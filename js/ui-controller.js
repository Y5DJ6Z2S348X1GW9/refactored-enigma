// UI Controller Module
import { getElement, getElements, addListener } from './utils.js';

export class UIController {
    constructor() {
        this.elements = {};
        this.listeners = [];
        this.callbacks = {};
    }

    /**
     * Initialize UI elements
     */
    init() {
        // Get all UI elements
        this.elements = {
            // File upload
            fileUploadArea: getElement('file-upload-area'),
            fileInput: getElement('file-input'),
            fileSelectedInfo: getElement('file-selected-info'),
            fileName: getElement('file-name'),
            fileSize: getElement('file-size'),
            removeFileBtn: getElement('remove-file-btn'),

            // Buttons
            convertBtn: getElement('convert-btn'),
            downloadBtn: getElement('download-btn'),

            // Preview
            previewPanel: getElement('preview-panel'),
            previewContent: getElement('preview-content'),
            previewEmpty: getElement('preview-empty'),

            // Settings
            themeSelect: getElement('theme-select'),
            fontSizeInput: getElement('font-size'),
            fontSizeValue: getElement('font-size-value'),
            lineHeightInput: getElement('line-height'),
            lineHeightValue: getElement('line-height-value'),
            marginSelect: getElement('margin-select'),
            orientationSelect: getElement('orientation-select'),
            pageNumbersToggle: getElement('page-numbers-toggle'),
            tocToggle: getElement('toc-toggle'),

            // Progress
            progressBar: getElement('progress-bar'),
            progressFill: getElement('progress-fill'),

            // Loading
            loadingSpinner: getElement('loading-spinner'),

            // Stats
            wordCount: getElement('word-count'),
            charCount: getElement('char-count')
        };

        this.setupEventListeners();
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        const { elements } = this;

        // File upload click
        if (elements.fileUploadArea && elements.fileInput) {
            this.addListener(elements.fileUploadArea, 'click', () => {
                elements.fileInput.click();
            });
        }

        // File input change
        if (elements.fileInput) {
            this.addListener(elements.fileInput, 'change', (e) => {
                const file = e.target.files[0];
                this.trigger('fileSelected', file);
            });
        }

        // Remove file button
        if (elements.removeFileBtn) {
            this.addListener(elements.removeFileBtn, 'click', (e) => {
                e.stopPropagation();
                this.trigger('fileRemoved');
            });
        }

        // Convert button
        if (elements.convertBtn) {
            this.addListener(elements.convertBtn, 'click', () => {
                this.trigger('convert');
            });
        }

        // Download button
        if (elements.downloadBtn) {
            this.addListener(elements.downloadBtn, 'click', () => {
                this.trigger('download');
            });
        }

        // Settings changes
        if (elements.themeSelect) {
            this.addListener(elements.themeSelect, 'change', (e) => {
                this.trigger('settingChanged', { theme: e.target.value });
            });
        }

        if (elements.fontSizeInput) {
            this.addListener(elements.fontSizeInput, 'input', (e) => {
                const value = parseInt(e.target.value);
                if (elements.fontSizeValue) {
                    elements.fontSizeValue.textContent = value;
                }
                this.trigger('settingChanged', { fontSize: value });
            });
        }

        if (elements.lineHeightInput) {
            this.addListener(elements.lineHeightInput, 'input', (e) => {
                const value = parseFloat(e.target.value);
                if (elements.lineHeightValue) {
                    elements.lineHeightValue.textContent = value.toFixed(1);
                }
                this.trigger('settingChanged', { lineHeight: value });
            });
        }

        if (elements.marginSelect) {
            this.addListener(elements.marginSelect, 'change', (e) => {
                this.trigger('settingChanged', { margin: e.target.value });
            });
        }

        if (elements.orientationSelect) {
            this.addListener(elements.orientationSelect, 'change', (e) => {
                this.trigger('settingChanged', { orientation: e.target.value });
            });
        }

        if (elements.pageNumbersToggle) {
            this.addListener(elements.pageNumbersToggle, 'change', (e) => {
                this.trigger('settingChanged', { pageNumbers: e.target.checked });
            });
        }

        if (elements.tocToggle) {
            this.addListener(elements.tocToggle, 'change', (e) => {
                this.trigger('settingChanged', { tableOfContents: e.target.checked });
            });
        }
    }

    /**
     * Add event listener with cleanup
     */
    addListener(element, event, handler) {
        const cleanup = addListener(element, event, handler);
        this.listeners.push(cleanup);
    }

    /**
     * Set callback for events
     */
    on(event, callback) {
        this.callbacks[event] = callback;
    }

    /**
     * Trigger callback
     */
    trigger(event, data = null) {
        if (this.callbacks[event]) {
            this.callbacks[event](data);
        }
    }

    /**
     * Show file selected state
     */
    showFileSelected(fileInfo) {
        const { elements } = this;
        
        if (elements.fileSelectedInfo) {
            elements.fileSelectedInfo.style.display = 'flex';
            elements.fileSelectedInfo.classList.add('fade-in');
        }

        if (elements.fileName) {
            elements.fileName.textContent = fileInfo.name;
        }

        if (elements.fileSize) {
            elements.fileSize.textContent = fileInfo.size;
        }

        if (elements.convertBtn) {
            elements.convertBtn.disabled = false;
        }
    }

    /**
     * Hide file selected state
     */
    hideFileSelected() {
        const { elements } = this;

        if (elements.fileSelectedInfo) {
            elements.fileSelectedInfo.style.display = 'none';
        }

        if (elements.fileInput) {
            elements.fileInput.value = '';
        }

        if (elements.convertBtn) {
            elements.convertBtn.disabled = true;
        }

        this.hidePreview();
    }

    /**
     * Show preview
     */
    showPreview(htmlContent) {
        const { elements } = this;

        if (elements.previewEmpty) {
            elements.previewEmpty.style.display = 'none';
        }

        if (elements.previewContent) {
            elements.previewContent.innerHTML = htmlContent;
            elements.previewContent.style.display = 'block';
            elements.previewContent.classList.add('fade-in');
        }

        if (elements.downloadBtn) {
            elements.downloadBtn.disabled = false;
        }
    }

    /**
     * Hide preview
     */
    hidePreview() {
        const { elements } = this;

        if (elements.previewEmpty) {
            elements.previewEmpty.style.display = 'flex';
        }

        if (elements.previewContent) {
            elements.previewContent.style.display = 'none';
            elements.previewContent.innerHTML = '';
        }

        if (elements.downloadBtn) {
            elements.downloadBtn.disabled = true;
        }
    }

    /**
     * Show loading state
     */
    showLoading(show = true) {
        const { elements } = this;

        if (elements.loadingSpinner) {
            elements.loadingSpinner.style.display = show ? 'block' : 'none';
        }

        if (elements.convertBtn) {
            elements.convertBtn.disabled = show;
        }
    }

    /**
     * Update progress bar
     */
    updateProgress(percent) {
        const { elements } = this;

        if (elements.progressBar) {
            elements.progressBar.style.display = 'block';
        }

        if (elements.progressFill) {
            elements.progressFill.style.width = `${percent}%`;
        }

        if (percent >= 100) {
            setTimeout(() => {
                if (elements.progressBar) {
                    elements.progressBar.style.display = 'none';
                }
            }, 1000);
        }
    }

    /**
     * Update statistics
     */
    updateStats(stats) {
        const { elements } = this;

        if (elements.wordCount && stats.words !== undefined) {
            elements.wordCount.textContent = stats.words.toLocaleString();
        }

        if (elements.charCount && stats.characters !== undefined) {
            elements.charCount.textContent = stats.characters.toLocaleString();
        }
    }

    /**
     * Set button state
     */
    setButtonState(buttonElement, state) {
        if (!buttonElement) return;

        switch (state) {
            case 'loading':
                buttonElement.disabled = true;
                buttonElement.classList.add('loading');
                break;
            case 'success':
                buttonElement.disabled = false;
                buttonElement.classList.remove('loading');
                buttonElement.classList.add('success');
                setTimeout(() => {
                    buttonElement.classList.remove('success');
                }, 2000);
                break;
            case 'error':
                buttonElement.disabled = false;
                buttonElement.classList.remove('loading');
                buttonElement.classList.add('error');
                setTimeout(() => {
                    buttonElement.classList.remove('error');
                }, 2000);
                break;
            default:
                buttonElement.disabled = false;
                buttonElement.classList.remove('loading', 'success', 'error');
        }
    }

    /**
     * Cleanup listeners
     */
    destroy() {
        this.listeners.forEach(cleanup => cleanup());
        this.listeners = [];
        this.callbacks = {};
    }
}

export default UIController;

