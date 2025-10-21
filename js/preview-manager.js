// Preview Manager Module
import { debounce } from './utils.js';

export class PreviewManager {
    constructor() {
        this.currentContent = null;
        this.updateCallback = null;
        this.debouncedUpdate = null;
    }

    /**
     * Set update callback
     */
    onUpdate(callback) {
        this.updateCallback = callback;
        // Debounce updates to improve performance
        this.debouncedUpdate = debounce(callback, 300);
    }

    /**
     * Update preview content
     */
    update(htmlContent, immediate = false) {
        this.currentContent = htmlContent;

        if (immediate && this.updateCallback) {
            this.updateCallback(htmlContent);
        } else if (this.debouncedUpdate) {
            this.debouncedUpdate(htmlContent);
        }
    }

    /**
     * Clear preview
     */
    clear() {
        this.currentContent = null;
        if (this.updateCallback) {
            this.updateCallback('');
        }
    }

    /**
     * Get current content
     */
    getContent() {
        return this.currentContent;
    }

    /**
     * Scroll preview to element
     */
    scrollToElement(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    /**
     * Highlight code blocks in preview
     */
    highlightCode() {
        if (typeof Prism !== 'undefined') {
            Prism.highlightAll();
        }
    }

    /**
     * Make links in preview safe
     */
    sanitizeLinks() {
        const previewElement = document.getElementById('preview-content');
        if (!previewElement) return;

        const links = previewElement.querySelectorAll('a');
        links.forEach(link => {
            // Open external links in new tab
            if (link.href.startsWith('http')) {
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            }
        });
    }

    /**
     * Add copy buttons to code blocks
     */
    addCopyButtons() {
        const previewElement = document.getElementById('preview-content');
        if (!previewElement) return;

        const codeBlocks = previewElement.querySelectorAll('pre code');
        codeBlocks.forEach((codeBlock, index) => {
            const pre = codeBlock.parentElement;
            
            // Skip if button already exists
            if (pre.querySelector('.copy-btn')) return;

            const button = document.createElement('button');
            button.className = 'copy-btn';
            button.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
            `;
            button.title = 'Copy code';

            button.style.cssText = `
                position: absolute;
                top: 8px;
                right: 8px;
                padding: 6px 8px;
                background: rgba(255, 255, 255, 0.1);
                border: 1px solid rgba(255, 255, 255, 0.2);
                border-radius: 4px;
                color: white;
                cursor: pointer;
                opacity: 0;
                transition: all 0.2s;
            `;

            button.addEventListener('click', async () => {
                const code = codeBlock.textContent;
                try {
                    await navigator.clipboard.writeText(code);
                    button.innerHTML = `
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    `;
                    button.style.background = 'rgba(16, 185, 129, 0.2)';
                    setTimeout(() => {
                        button.innerHTML = `
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                            </svg>
                        `;
                        button.style.background = 'rgba(255, 255, 255, 0.1)';
                    }, 2000);
                } catch (err) {
                    console.error('Failed to copy:', err);
                }
            });

            pre.style.position = 'relative';
            pre.addEventListener('mouseenter', () => {
                button.style.opacity = '1';
            });
            pre.addEventListener('mouseleave', () => {
                button.style.opacity = '0';
            });

            pre.appendChild(button);
        });
    }

    /**
     * Setup preview features
     */
    setupFeatures() {
        this.sanitizeLinks();
        this.addCopyButtons();
        this.highlightCode();
    }

    /**
     * Export preview as HTML
     */
    exportHTML() {
        if (!this.currentContent) return null;

        const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Markdown Document</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 0 auto;
            padding: 2rem;
            color: #333;
        }
        h1, h2, h3, h4, h5, h6 {
            margin-top: 1.5em;
            margin-bottom: 0.5em;
            font-weight: bold;
        }
        code {
            background: #f4f4f4;
            padding: 0.2em 0.4em;
            border-radius: 3px;
            font-family: monospace;
        }
        pre {
            background: #f4f4f4;
            padding: 1em;
            border-radius: 5px;
            overflow-x: auto;
        }
        pre code {
            background: transparent;
            padding: 0;
        }
        table {
            border-collapse: collapse;
            width: 100%;
            margin: 1em 0;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 0.75em;
            text-align: left;
        }
        th {
            background: #f4f4f4;
        }
        img {
            max-width: 100%;
            height: auto;
        }
    </style>
</head>
<body>
    ${this.currentContent}
</body>
</html>
        `;

        return html;
    }
}

export default PreviewManager;

