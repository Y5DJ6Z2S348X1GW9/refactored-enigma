// Keyboard Shortcuts Module
import { showToast } from './utils.js';

export class KeyboardShortcuts {
    constructor(app) {
        this.app = app;
        this.shortcuts = new Map();
        this.isEnabled = true;
        this.setupShortcuts();
        this.init();
    }

    /**
     * Setup default shortcuts
     */
    setupShortcuts() {
        // Open file (Ctrl/Cmd + O)
        this.register(['Control+KeyO', 'Meta+KeyO'], () => {
            const fileInput = document.getElementById('file-input');
            if (fileInput) {
                fileInput.click();
                return true;
            }
            return false;
        }, 'Open file');

        // Download PDF (Ctrl/Cmd + S)
        this.register(['Control+KeyS', 'Meta+KeyS'], () => {
            const downloadBtn = document.getElementById('download-btn');
            if (downloadBtn && !downloadBtn.disabled) {
                downloadBtn.click();
                return true;
            }
            showToast('Please generate preview first', 'warning');
            return false;
        }, 'Download PDF');

        // Generate preview (Ctrl/Cmd + Enter)
        this.register(['Control+Enter', 'Meta+Enter'], () => {
            const convertBtn = document.getElementById('convert-btn');
            if (convertBtn && !convertBtn.disabled) {
                convertBtn.click();
                return true;
            }
            return false;
        }, 'Generate preview');

        // Clear file (Escape)
        this.register(['Escape'], () => {
            const removeBtn = document.getElementById('remove-file-btn');
            const fileSelectedInfo = document.getElementById('file-selected-info');
            if (fileSelectedInfo && fileSelectedInfo.style.display !== 'none') {
                if (removeBtn) {
                    removeBtn.click();
                    return true;
                }
            }
            return false;
        }, 'Clear selection');

        // Print (Ctrl/Cmd + P)
        this.register(['Control+KeyP', 'Meta+KeyP'], () => {
            const previewContent = document.getElementById('preview-content');
            if (previewContent && previewContent.style.display !== 'none') {
                window.print();
                return true;
            }
            return false;
        }, 'Print preview');

        // Toggle settings panel (Ctrl/Cmd + ,)
        this.register(['Control+Comma', 'Meta+Comma'], () => {
            // Could toggle a settings modal if implemented
            showToast('Settings panel', 'info');
            return true;
        }, 'Toggle settings');

        // Show shortcuts help (Ctrl/Cmd + /)
        this.register(['Control+Slash', 'Meta+Slash'], () => {
            this.showHelp();
            return true;
        }, 'Show keyboard shortcuts');

        // Quick theme switch (Alt + 1-6)
        const themes = ['classic', 'modern', 'minimal', 'elegant', 'dark', 'sepia'];
        for (let i = 0; i < themes.length; i++) {
            this.register([`Alt+Digit${i + 1}`], () => {
                const themeSelect = document.getElementById('theme-select');
                if (themeSelect) {
                    themeSelect.value = themes[i];
                    themeSelect.dispatchEvent(new Event('change'));
                    showToast(`Theme: ${themes[i]}`, 'success');
                    return true;
                }
                return false;
            }, `Switch to ${themes[i]} theme`);
        }
    }

    /**
     * Register a keyboard shortcut
     */
    register(keys, handler, description = '') {
        if (!Array.isArray(keys)) {
            keys = [keys];
        }

        keys.forEach(key => {
            this.shortcuts.set(this.normalizeKey(key), {
                handler,
                description,
                originalKey: key
            });
        });
    }

    /**
     * Normalize key combination
     */
    normalizeKey(key) {
        return key.split('+')
            .map(k => k.trim())
            .sort()
            .join('+');
    }

    /**
     * Get key combination from event
     */
    getKeyFromEvent(event) {
        const keys = [];

        if (event.ctrlKey) keys.push('Control');
        if (event.metaKey) keys.push('Meta');
        if (event.altKey) keys.push('Alt');
        if (event.shiftKey) keys.push('Shift');

        if (event.code && !['ControlLeft', 'ControlRight', 'MetaLeft', 'MetaRight', 
                             'AltLeft', 'AltRight', 'ShiftLeft', 'ShiftRight'].includes(event.code)) {
            keys.push(event.code);
        }

        return this.normalizeKey(keys.join('+'));
    }

    /**
     * Initialize keyboard event listener
     */
    init() {
        document.addEventListener('keydown', (event) => {
            if (!this.isEnabled) return;

            // Don't trigger shortcuts when typing in inputs
            if (event.target.matches('input, textarea, select')) {
                // Except for Escape
                if (event.key !== 'Escape') {
                    return;
                }
            }

            const key = this.getKeyFromEvent(event);
            const shortcut = this.shortcuts.get(key);

            if (shortcut) {
                const handled = shortcut.handler(event);
                if (handled) {
                    event.preventDefault();
                    event.stopPropagation();
                }
            }
        });
    }

    /**
     * Enable shortcuts
     */
    enable() {
        this.isEnabled = true;
    }

    /**
     * Disable shortcuts
     */
    disable() {
        this.isEnabled = false;
    }

    /**
     * Show shortcuts help modal
     */
    showHelp() {
        const shortcuts = Array.from(this.shortcuts.entries())
            .filter(([_, data]) => data.description)
            .map(([key, data]) => ({
                key: data.originalKey,
                description: data.description
            }));

        const modal = document.createElement('div');
        modal.className = 'shortcuts-modal';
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
        `;

        const content = document.createElement('div');
        content.style.cssText = `
            background: white;
            border-radius: 12px;
            padding: 2rem;
            max-width: 600px;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1);
            animation: scaleIn 0.2s ease-out;
        `;

        const title = document.createElement('h2');
        title.textContent = '⌨️ Keyboard Shortcuts';
        title.style.cssText = `
            margin: 0 0 1.5rem 0;
            font-size: 1.5rem;
            font-weight: 700;
            color: #1e293b;
        `;

        const table = document.createElement('div');
        table.style.cssText = `
            display: grid;
            gap: 0.75rem;
        `;

        shortcuts.forEach(({ key, description }) => {
            const row = document.createElement('div');
            row.style.cssText = `
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 0.75rem;
                background: #f8fafc;
                border-radius: 8px;
            `;

            const keyEl = document.createElement('kbd');
            keyEl.textContent = key.replace('Control', 'Ctrl').replace('Meta', 'Cmd').replace('Key', '');
            keyEl.style.cssText = `
                font-family: monospace;
                background: #e2e8f0;
                padding: 0.25rem 0.5rem;
                border-radius: 4px;
                font-size: 0.875rem;
                font-weight: 600;
                color: #475569;
            `;

            const descEl = document.createElement('span');
            descEl.textContent = description;
            descEl.style.cssText = `
                color: #64748b;
                font-size: 0.875rem;
            `;

            row.appendChild(descEl);
            row.appendChild(keyEl);
            table.appendChild(row);
        });

        const closeBtn = document.createElement('button');
        closeBtn.textContent = 'Close';
        closeBtn.style.cssText = `
            margin-top: 1.5rem;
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

        content.appendChild(title);
        content.appendChild(table);
        content.appendChild(closeBtn);
        modal.appendChild(content);

        modal.onclick = (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        };

        document.body.appendChild(modal);

        // Auto-close with Escape
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }

    /**
     * Get all registered shortcuts
     */
    getAll() {
        return Array.from(this.shortcuts.entries()).map(([key, data]) => ({
            key: data.originalKey,
            description: data.description
        }));
    }
}

export default KeyboardShortcuts;

