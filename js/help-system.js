// Help System Module
import { showToast } from './utils.js';

export class HelpSystem {
    constructor() {
        this.helpContent = this.getHelpContent();
    }

    /**
     * Get help content
     */
    getHelpContent() {
        return {
            'getting-started': {
                title: 'Getting Started',
                icon: '🚀',
                content: `
                    <h3>Quick Start Guide</h3>
                    <ol>
                        <li><strong>Upload</strong> - Click or drag & drop your Markdown file</li>
                        <li><strong>Preview</strong> - Click "Generate Preview" to see your document</li>
                        <li><strong>Customize</strong> - Adjust theme and settings in the left panel</li>
                        <li><strong>Download</strong> - Click "Download PDF" to save your file</li>
                    </ol>
                    <p>You can also use keyboard shortcuts for faster workflow!</p>
                `
            },
            'features': {
                title: 'Features',
                icon: '✨',
                content: `
                    <h3>What Can You Do?</h3>
                    <ul>
                        <li>🎨 <strong>6 Beautiful Themes</strong> - Classic, Modern, Minimal, Elegant, Dark, and Sepia</li>
                        <li>⚙️ <strong>Customizable Settings</strong> - Font size, line height, margins, and orientation</li>
                        <li>📊 <strong>Statistics</strong> - Word and character count</li>
                        <li>💾 <strong>Export Options</strong> - PDF, HTML, or print directly</li>
                        <li>⌨️ <strong>Keyboard Shortcuts</strong> - Work faster with shortcuts</li>
                        <li>🌓 <strong>Dark Mode</strong> - Easy on the eyes</li>
                        <li>📄 <strong>Table of Contents</strong> - Auto-generate TOC</li>
                        <li>🔢 <strong>Page Numbers</strong> - Optional page numbering</li>
                    </ul>
                `
            },
            'markdown': {
                title: 'Markdown Support',
                icon: '📝',
                content: `
                    <h3>Supported Markdown Features</h3>
                    <ul>
                        <li><strong>Headers</strong> - H1 through H6</li>
                        <li><strong>Text Formatting</strong> - Bold, italic, strikethrough</li>
                        <li><strong>Lists</strong> - Ordered and unordered, with nesting</li>
                        <li><strong>Code</strong> - Inline code and code blocks with syntax highlighting</li>
                        <li><strong>Blockquotes</strong> - Beautiful quote styling</li>
                        <li><strong>Tables</strong> - Full table support</li>
                        <li><strong>Links</strong> - Internal and external</li>
                        <li><strong>Images</strong> - With captions</li>
                        <li><strong>Horizontal Rules</strong> - Section dividers</li>
                        <li><strong>Task Lists</strong> - Checkboxes</li>
                    </ul>
                    <p><a href="#" onclick="window.open('example.md'); return false;">View example file</a> for syntax reference.</p>
                `
            },
            'shortcuts': {
                title: 'Keyboard Shortcuts',
                icon: '⌨️',
                content: `
                    <h3>Speed Up Your Workflow</h3>
                    <table>
                        <tr>
                            <th>Shortcut</th>
                            <th>Action</th>
                        </tr>
                        <tr>
                            <td><kbd>Ctrl/Cmd + O</kbd></td>
                            <td>Open file</td>
                        </tr>
                        <tr>
                            <td><kbd>Ctrl/Cmd + S</kbd></td>
                            <td>Download PDF</td>
                        </tr>
                        <tr>
                            <td><kbd>Ctrl/Cmd + P</kbd></td>
                            <td>Print preview</td>
                        </tr>
                        <tr>
                            <td><kbd>Ctrl/Cmd + Enter</kbd></td>
                            <td>Generate preview</td>
                        </tr>
                        <tr>
                            <td><kbd>Escape</kbd></td>
                            <td>Clear selection</td>
                        </tr>
                        <tr>
                            <td><kbd>Ctrl/Cmd + /</kbd></td>
                            <td>Show all shortcuts</td>
                        </tr>
                        <tr>
                            <td><kbd>Alt + 1-6</kbd></td>
                            <td>Quick theme switch</td>
                        </tr>
                        <tr>
                            <td><kbd>Alt + T</kbd></td>
                            <td>Toggle dark mode</td>
                        </tr>
                    </table>
                `
            },
            'tips': {
                title: 'Tips & Tricks',
                icon: '💡',
                content: `
                    <h3>Pro Tips</h3>
                    <ul>
                        <li><strong>Settings persist</strong> - Your preferences are saved automatically</li>
                        <li><strong>Drag & Drop</strong> - Fastest way to upload files</li>
                        <li><strong>Live Preview</strong> - See changes as you adjust settings</li>
                        <li><strong>Export HTML</strong> - Create standalone HTML files</li>
                        <li><strong>Print-friendly</strong> - Use Ctrl+P for quick printing</li>
                        <li><strong>Copy Code</strong> - Hover over code blocks to copy</li>
                        <li><strong>External Links</strong> - Open automatically in new tabs</li>
                        <li><strong>Test with Example</strong> - Use example.md to test features</li>
                    </ul>
                `
            },
            'troubleshooting': {
                title: 'Troubleshooting',
                icon: '🔧',
                content: `
                    <h3>Common Issues</h3>
                    <dl>
                        <dt><strong>PDF doesn't generate</strong></dt>
                        <dd>Make sure you've generated a preview first. Try refreshing the page if the issue persists.</dd>
                        
                        <dt><strong>Formatting looks wrong</strong></dt>
                        <dd>Check your Markdown syntax. Use the example file as a reference.</dd>
                        
                        <dt><strong>File won't upload</strong></dt>
                        <dd>Ensure your file has .md or .markdown extension and is under 10MB.</dd>
                        
                        <dt><strong>Images don't appear in PDF</strong></dt>
                        <dd>Use publicly accessible image URLs or base64 encoded images.</dd>
                        
                        <dt><strong>Settings don't save</strong></dt>
                        <dd>Check if your browser allows localStorage. Clear browser cache if needed.</dd>
                    </dl>
                `
            }
        };
    }

    /**
     * Show help modal
     */
    showHelp(section = null) {
        const modal = document.createElement('div');
        modal.className = 'help-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.2s ease-out;
            padding: 1rem;
        `;

        const container = document.createElement('div');
        container.style.cssText = `
            background: white;
            border-radius: 12px;
            max-width: 900px;
            width: 100%;
            max-height: 85vh;
            display: flex;
            overflow: hidden;
            box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1);
            animation: scaleIn 0.2s ease-out;
        `;

        // Sidebar
        const sidebar = document.createElement('div');
        sidebar.style.cssText = `
            width: 250px;
            background: #f8fafc;
            padding: 1.5rem;
            border-right: 1px solid #e2e8f0;
            overflow-y: auto;
        `;

        const sidebarTitle = document.createElement('h2');
        sidebarTitle.textContent = '📚 Help Center';
        sidebarTitle.style.cssText = `
            margin: 0 0 1rem 0;
            font-size: 1.25rem;
            font-weight: 700;
            color: #1e293b;
        `;
        sidebar.appendChild(sidebarTitle);

        const nav = document.createElement('nav');
        Object.keys(this.helpContent).forEach(key => {
            const item = this.helpContent[key];
            const button = document.createElement('button');
            button.textContent = `${item.icon} ${item.title}`;
            button.style.cssText = `
                width: 100%;
                text-align: left;
                padding: 0.75rem;
                margin-bottom: 0.5rem;
                background: ${section === key ? '#e0e7ff' : 'white'};
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-size: 0.875rem;
                font-weight: 500;
                color: #475569;
                transition: all 0.2s;
            `;
            button.onmouseover = () => {
                if (section !== key) button.style.background = '#f1f5f9';
            };
            button.onmouseout = () => {
                if (section !== key) button.style.background = 'white';
            };
            button.onclick = () => {
                modal.remove();
                this.showHelp(key);
            };
            nav.appendChild(button);
        });
        sidebar.appendChild(nav);

        // Content
        const content = document.createElement('div');
        content.style.cssText = `
            flex: 1;
            padding: 2rem;
            overflow-y: auto;
        `;

        const currentSection = section ? this.helpContent[section] : this.helpContent['getting-started'];
        
        const contentTitle = document.createElement('h1');
        contentTitle.textContent = `${currentSection.icon} ${currentSection.title}`;
        contentTitle.style.cssText = `
            margin: 0 0 1.5rem 0;
            font-size: 2rem;
            font-weight: 700;
            color: #1e293b;
        `;

        const contentBody = document.createElement('div');
        contentBody.innerHTML = currentSection.content;
        contentBody.style.cssText = `
            color: #475569;
            line-height: 1.7;
        `;

        // Style content elements
        contentBody.querySelectorAll('h3').forEach(h3 => {
            h3.style.cssText = `
                margin: 1.5rem 0 1rem 0;
                font-size: 1.25rem;
                font-weight: 600;
                color: #1e293b;
            `;
        });

        contentBody.querySelectorAll('ul, ol').forEach(list => {
            list.style.cssText = `
                margin: 1rem 0;
                padding-left: 1.5rem;
            `;
        });

        contentBody.querySelectorAll('li').forEach(li => {
            li.style.cssText = `
                margin: 0.5rem 0;
            `;
        });

        contentBody.querySelectorAll('table').forEach(table => {
            table.style.cssText = `
                width: 100%;
                border-collapse: collapse;
                margin: 1rem 0;
            `;
        });

        contentBody.querySelectorAll('th, td').forEach(cell => {
            cell.style.cssText = `
                padding: 0.75rem;
                border: 1px solid #e2e8f0;
                text-align: left;
            `;
        });

        contentBody.querySelectorAll('th').forEach(th => {
            th.style.background = '#f8fafc';
            th.style.fontWeight = '600';
        });

        contentBody.querySelectorAll('kbd').forEach(kbd => {
            kbd.style.cssText = `
                font-family: monospace;
                background: #e2e8f0;
                padding: 0.25rem 0.5rem;
                border-radius: 4px;
                font-size: 0.875rem;
                font-weight: 600;
                color: #475569;
            `;
        });

        contentBody.querySelectorAll('dl').forEach(dl => {
            dl.style.margin = '1rem 0';
        });

        contentBody.querySelectorAll('dt').forEach(dt => {
            dt.style.cssText = `
                font-weight: 600;
                color: #1e293b;
                margin-top: 1rem;
            `;
        });

        contentBody.querySelectorAll('dd').forEach(dd => {
            dd.style.cssText = `
                margin: 0.5rem 0 0 1rem;
                color: #64748b;
            `;
        });

        const closeBtn = document.createElement('button');
        closeBtn.textContent = '✕ Close';
        closeBtn.style.cssText = `
            margin-top: 2rem;
            width: 100%;
            padding: 0.75rem;
            background: #3b82f6;
            color: white;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.2s;
        `;
        closeBtn.onmouseover = () => closeBtn.style.background = '#2563eb';
        closeBtn.onmouseout = () => closeBtn.style.background = '#3b82f6';
        closeBtn.onclick = () => modal.remove();

        content.appendChild(contentTitle);
        content.appendChild(contentBody);
        content.appendChild(closeBtn);

        container.appendChild(sidebar);
        container.appendChild(content);
        modal.appendChild(container);

        modal.onclick = (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        };

        document.body.appendChild(modal);

        // Handle escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }

    /**
     * Show quick tip
     */
    showQuickTip() {
        const tips = [
            'Press Ctrl+/ to see all keyboard shortcuts',
            'Your settings are automatically saved',
            'Drag & drop files for quick upload',
            'Try different themes to find your style',
            'Use the example.md file to test features',
            'Code blocks support syntax highlighting',
            'Enable Table of Contents for long documents',
            'Export to HTML for web publishing'
        ];

        const randomTip = tips[Math.floor(Math.random() * tips.length)];
        showToast(`💡 Tip: ${randomTip}`, 'info');
    }

    /**
     * Add help button to UI
     */
    addHelpButton() {
        const header = document.querySelector('.header-content');
        if (!header) return;

        const helpBtn = document.createElement('button');
        helpBtn.className = 'btn btn-icon';
        helpBtn.id = 'help-btn';
        helpBtn.title = 'Help (F1)';
        helpBtn.setAttribute('aria-label', 'Show help');
        helpBtn.innerHTML = `
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
        `;

        helpBtn.addEventListener('click', () => {
            this.showHelp();
        });

        // F1 shortcut
        document.addEventListener('keydown', (e) => {
            if (e.key === 'F1') {
                e.preventDefault();
                this.showHelp();
            }
        });

        header.appendChild(helpBtn);
    }
}

export default HelpSystem;

