// Markdown Parsing Module
import { CONFIG } from './config.js';
import { showToast } from './utils.js';

export class MarkdownParser {
    constructor() {
        this.markedInstance = null;
        this.initMarked();
    }

    /**
     * Initialize marked.js with custom configuration
     */
    initMarked() {
        if (typeof marked === 'undefined') {
            console.error('Marked.js library not loaded');
            return;
        }

        // Configure marked
        marked.setOptions({
            ...CONFIG.MARKDOWN,
            highlight: (code, lang) => {
                return this.highlightCode(code, lang);
            }
        });

        // Custom renderer
        const renderer = new marked.Renderer();

        // Custom heading renderer (for TOC support)
        renderer.heading = (text, level) => {
            const escapedText = text.toLowerCase().replace(/[^\w]+/g, '-');
            return `
                <h${level} id="${escapedText}">
                    ${text}
                </h${level}>
            `;
        };

        // Custom link renderer (open external links in new tab)
        renderer.link = (href, title, text) => {
            const isExternal = href.startsWith('http') || href.startsWith('//');
            const target = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
            const titleAttr = title ? ` title="${title}"` : '';
            return `<a href="${href}"${titleAttr}${target}>${text}</a>`;
        };

        // Custom code renderer
        renderer.code = (code, language) => {
            const highlighted = this.highlightCode(code, language);
            const lang = language || 'plaintext';
            return `
                <pre><code class="language-${lang}">${highlighted}</code></pre>
            `;
        };

        // Custom image renderer
        renderer.image = (href, title, text) => {
            const titleAttr = title ? ` title="${title}"` : '';
            const altAttr = text ? ` alt="${text}"` : '';
            return `<img src="${href}"${titleAttr}${altAttr} loading="lazy">`;
        };

        // Custom table renderer
        renderer.table = (header, body) => {
            return `
                <div class="table-wrapper">
                    <table>
                        <thead>${header}</thead>
                        <tbody>${body}</tbody>
                    </table>
                </div>
            `;
        };

        marked.use({ renderer });
        this.markedInstance = marked;
    }

    /**
     * Parse markdown to HTML
     */
    parse(markdownText) {
        try {
            if (!this.markedInstance) {
                throw new Error('Marked.js not initialized');
            }

            const html = this.markedInstance.parse(markdownText);
            return html;
        } catch (error) {
            console.error('Markdown parsing error:', error);
            showToast(CONFIG.MESSAGES.PARSE_ERROR, 'error');
            throw error;
        }
    }

    /**
     * Simple syntax highlighting
     */
    highlightCode(code, language) {
        // Escape HTML
        code = code
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');

        // Basic syntax highlighting
        if (!language) return code;

        // JavaScript/TypeScript
        if (['javascript', 'js', 'typescript', 'ts'].includes(language)) {
            code = this.highlightJavaScript(code);
        }
        // Python
        else if (language === 'python' || language === 'py') {
            code = this.highlightPython(code);
        }
        // HTML
        else if (language === 'html' || language === 'xml') {
            code = this.highlightHTML(code);
        }
        // CSS
        else if (language === 'css' || language === 'scss') {
            code = this.highlightCSS(code);
        }
        // JSON
        else if (language === 'json') {
            code = this.highlightJSON(code);
        }

        return code;
    }

    highlightJavaScript(code) {
        const keywords = /\b(const|let|var|function|return|if|else|for|while|switch|case|break|continue|class|extends|import|export|default|async|await|try|catch|finally|throw|new|this|super|static|typeof|instanceof)\b/g;
        const strings = /(["'`])(?:(?=(\\?))\2.)*?\1/g;
        const comments = /(\/\/.*$|\/\*[\s\S]*?\*\/)/gm;
        const numbers = /\b(\d+)\b/g;

        return code
            .replace(comments, '<span style="color: #6a9955;">$1</span>')
            .replace(strings, '<span style="color: #ce9178;">$&</span>')
            .replace(keywords, '<span style="color: #569cd6;">$&</span>')
            .replace(numbers, '<span style="color: #b5cea8;">$&</span>');
    }

    highlightPython(code) {
        const keywords = /\b(def|class|if|elif|else|for|while|return|import|from|as|try|except|finally|with|lambda|yield|pass|break|continue|raise|async|await)\b/g;
        const strings = /(["'])(?:(?=(\\?))\2.)*?\1/g;
        const comments = /#.*$/gm;
        const numbers = /\b(\d+)\b/g;

        return code
            .replace(comments, '<span style="color: #6a9955;">$&</span>')
            .replace(strings, '<span style="color: #ce9178;">$&</span>')
            .replace(keywords, '<span style="color: #569cd6;">$&</span>')
            .replace(numbers, '<span style="color: #b5cea8;">$&</span>');
    }

    highlightHTML(code) {
        const tags = /(&lt;\/?)([\w-]+)([^&]*?)(&gt;)/g;
        const attributes = /([\w-]+)=["']([^"']*)["']/g;

        return code
            .replace(tags, (match, open, tag, attrs, close) => {
                attrs = attrs.replace(attributes, '<span style="color: #9cdcfe;">$1</span>=<span style="color: #ce9178;">"$2"</span>');
                return `<span style="color: #808080;">${open}</span><span style="color: #569cd6;">${tag}</span>${attrs}<span style="color: #808080;">${close}</span>`;
            });
    }

    highlightCSS(code) {
        const properties = /([\w-]+):/g;
        const values = /:([^;]+);/g;
        const selectors = /^([.#]?[\w-]+)/gm;

        return code
            .replace(selectors, '<span style="color: #d7ba7d;">$1</span>')
            .replace(properties, '<span style="color: #9cdcfe;">$1</span>:')
            .replace(values, ':<span style="color: #ce9178;">$1</span>;');
    }

    highlightJSON(code) {
        const keys = /"([\w]+)":/g;
        const strings = /:"([^"]*)"/g;
        const numbers = /:(\d+)/g;
        const booleans = /:(true|false|null)/g;

        return code
            .replace(keys, '<span style="color: #9cdcfe;">"$1"</span>:')
            .replace(strings, ':<span style="color: #ce9178;">"$1"</span>')
            .replace(numbers, ':<span style="color: #b5cea8;">$1</span>')
            .replace(booleans, ':<span style="color: #569cd6;">$1</span>');
    }

    /**
     * Extract table of contents from markdown
     */
    extractTOC(markdownText) {
        const headings = [];
        const lines = markdownText.split('\n');

        lines.forEach(line => {
            const match = line.match(/^(#{1,6})\s+(.+)$/);
            if (match) {
                const level = match[1].length;
                const text = match[2].trim();
                const id = text.toLowerCase().replace(/[^\w]+/g, '-');
                headings.push({ level, text, id });
            }
        });

        return headings;
    }

    /**
     * Generate TOC HTML
     */
    generateTOCHTML(toc) {
        if (!toc || toc.length === 0) return '';

        let html = '<nav class="table-of-contents"><h2>Table of Contents</h2><ul>';
        let currentLevel = 1;

        toc.forEach((heading, index) => {
            if (heading.level > currentLevel) {
                html += '<ul>'.repeat(heading.level - currentLevel);
            } else if (heading.level < currentLevel) {
                html += '</ul>'.repeat(currentLevel - heading.level);
            }

            html += `<li><a href="#${heading.id}">${heading.text}</a></li>`;
            currentLevel = heading.level;

            if (index === toc.length - 1) {
                html += '</ul>'.repeat(currentLevel);
            }
        });

        html += '</nav>';
        return html;
    }

    /**
     * Get word count from markdown
     */
    getWordCount(markdownText) {
        // Remove code blocks
        const withoutCode = markdownText.replace(/```[\s\S]*?```/g, '');
        // Remove inline code
        const withoutInlineCode = withoutCode.replace(/`[^`]*`/g, '');
        // Remove markdown syntax
        const plainText = withoutInlineCode
            .replace(/[#*_~\[\]()]/g, '')
            .replace(/!\[.*?\]\(.*?\)/g, '')
            .replace(/\[.*?\]\(.*?\)/g, '');
        
        // Count words
        const words = plainText.trim().split(/\s+/).filter(word => word.length > 0);
        return words.length;
    }
}

export default MarkdownParser;

