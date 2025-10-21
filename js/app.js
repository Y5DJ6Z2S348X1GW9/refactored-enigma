// Main Application
import { FileHandler, setupDragAndDrop } from './file-handler.js';
import { MarkdownParser } from './markdown-parser.js';
import { PDFGenerator } from './pdf-generator.js';
import { UIController } from './ui-controller.js';
import { PreviewManager } from './preview-manager.js';
import { SettingsManager } from './settings-manager.js';
import { KeyboardShortcuts } from './keyboard-shortcuts.js';
import { ExportManager } from './export-manager.js';
import { ThemeSwitcher } from './theme-switcher.js';
import { HelpSystem } from './help-system.js';
import { showToast } from './utils.js';

class MarkdownToPDFApp {
    constructor() {
        this.fileHandler = new FileHandler();
        this.markdownParser = new MarkdownParser();
        this.pdfGenerator = new PDFGenerator();
        this.uiController = new UIController();
        this.previewManager = new PreviewManager();
        this.settingsManager = new SettingsManager();
        this.keyboardShortcuts = null; // Initialize after app is ready
        this.exportManager = new ExportManager();
        this.themeSwitcher = new ThemeSwitcher();
        this.helpSystem = new HelpSystem();
        
        this.currentMarkdown = null;
        this.currentHTML = null;
    }

    /**
     * Initialize application
     */
    init() {
        // Initialize UI
        this.uiController.init();

        // Apply saved settings to UI
        this.settingsManager.applyToUI();

        // Setup event handlers
        this.setupEventHandlers();

        // Setup drag and drop
        const uploadArea = document.getElementById('file-upload-area');
        if (uploadArea) {
            setupDragAndDrop(uploadArea, (file) => {
                this.handleFileSelection(file);
            });
        }

        // Initialize keyboard shortcuts
        this.keyboardShortcuts = new KeyboardShortcuts(this);

        // Add export buttons to UI
        this.addExportButtons();

        // Initialize theme switcher
        this.themeSwitcher.init();
        this.themeSwitcher.addToggleButton();

        // Add help button
        this.helpSystem.addHelpButton();

        // Register Alt+T shortcut for theme toggle
        this.keyboardShortcuts.register(['Alt+KeyT'], () => {
            this.themeSwitcher.toggle();
            return true;
        }, 'Toggle dark mode');

        // Show welcome message and tip
        showToast('Welcome! Drop your Markdown file or click to upload. Press F1 for help!', 'info');
        
        // Show quick tip after 3 seconds
        setTimeout(() => {
            this.helpSystem.showQuickTip();
        }, 3000);
    }

    /**
     * Setup event handlers
     */
    setupEventHandlers() {
        // File selection
        this.uiController.on('fileSelected', (file) => {
            this.handleFileSelection(file);
        });

        // File removal
        this.uiController.on('fileRemoved', () => {
            this.handleFileRemoval();
        });

        // Convert button
        this.uiController.on('convert', () => {
            this.handlePreview();
        });

        // Download button
        this.uiController.on('download', () => {
            this.handleDownload();
        });

        // Settings changes
        this.uiController.on('settingChanged', (settings) => {
            this.handleSettingsChange(settings);
        });

        // Settings manager changes
        this.settingsManager.onChange((key, newValue, oldValue, allSettings) => {
            this.pdfGenerator.updateSettings(allSettings);
            // Re-generate preview if content exists
            if (this.currentHTML) {
                this.updatePreview();
            }
        });

        // Preview manager updates
        this.previewManager.onUpdate((htmlContent) => {
            this.uiController.showPreview(htmlContent);
            // Setup preview features after content is rendered
            setTimeout(() => {
                this.previewManager.setupFeatures();
            }, 100);
        });

        // File handler callbacks
        this.fileHandler.on('fileSelected', (fileInfo) => {
            this.uiController.showFileSelected(fileInfo);
        });

        this.fileHandler.on('fileRead', (content) => {
            this.currentMarkdown = content;
            this.parseMarkdown(content);
        });

        this.fileHandler.on('error', (message) => {
            showToast(message, 'error');
        });
    }

    /**
     * Handle file selection
     */
    async handleFileSelection(file) {
        if (this.fileHandler.handleFileSelect(file)) {
            try {
                await this.fileHandler.readFile();
            } catch (err) {
                console.error('File read error:', err);
            }
        }
    }

    /**
     * Handle file removal
     */
    handleFileRemoval() {
        this.fileHandler.clear();
        this.currentMarkdown = null;
        this.currentHTML = null;
        this.uiController.hideFileSelected();
        this.previewManager.clear();
    }

    /**
     * Parse markdown content
     */
    parseMarkdown(markdown) {
        try {
            let html = this.markdownParser.parse(markdown);

            // Add table of contents if enabled
            if (this.settingsManager.get('tableOfContents')) {
                const toc = this.markdownParser.extractTOC(markdown);
                const tocHTML = this.markdownParser.generateTOCHTML(toc);
                html = tocHTML + html;
            }

            this.currentHTML = html;

            // Update export manager
            this.exportManager.setContent(html, markdown);

            // Update export buttons state
            if (this.updateExportButtons) {
                this.updateExportButtons();
            }

            // Update statistics
            const wordCount = this.markdownParser.getWordCount(markdown);
            this.uiController.updateStats({
                words: wordCount,
                characters: markdown.length
            });

            // Auto-preview
            this.updatePreview();

        } catch (err) {
            console.error('Markdown parse error:', err);
            showToast('Failed to parse Markdown', 'error');
        }
    }

    /**
     * Update preview with current settings
     */
    updatePreview() {
        if (this.currentHTML) {
            this.previewManager.update(this.currentHTML, true);
        }
    }

    /**
     * Handle preview generation
     */
    handlePreview() {
        if (!this.currentMarkdown) {
            showToast('Please select a file first', 'warning');
            return;
        }

        this.parseMarkdown(this.currentMarkdown);
    }

    /**
     * Handle PDF download
     */
    async handleDownload() {
        if (!this.currentHTML) {
            showToast('Please generate preview first', 'warning');
            return;
        }

        try {
            this.uiController.showLoading(true);
            this.uiController.setButtonState(
                this.uiController.elements.downloadBtn,
                'loading'
            );

            const filename = this.fileHandler.getPDFFilename();

            await this.pdfGenerator.generate(
                this.currentHTML,
                filename,
                (progress) => {
                    this.uiController.updateProgress(progress);
                }
            );

            this.uiController.setButtonState(
                this.uiController.elements.downloadBtn,
                'success'
            );

        } catch (err) {
            console.error('PDF generation error:', err);
            this.uiController.setButtonState(
                this.uiController.elements.downloadBtn,
                'error'
            );
        } finally {
            this.uiController.showLoading(false);
        }
    }

    /**
     * Handle settings changes
     */
    handleSettingsChange(settings) {
        this.settingsManager.update(settings);
    }

    /**
     * Add export buttons to UI
     */
    addExportButtons() {
        const toolbar = document.querySelector('.preview-toolbar .preview-actions');
        if (!toolbar) return;

        // Export HTML button
        const exportHTMLBtn = document.createElement('button');
        exportHTMLBtn.className = 'btn btn-secondary';
        exportHTMLBtn.id = 'export-html-btn';
        exportHTMLBtn.disabled = true;
        exportHTMLBtn.innerHTML = `
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            Export HTML
        `;
        exportHTMLBtn.style.display = 'none'; // Show only on larger screens

        exportHTMLBtn.addEventListener('click', () => {
            const filename = this.fileHandler.currentFile?.name.replace(/\.(md|markdown)$/i, '.html') || 'document.html';
            this.exportManager.exportHTML(filename);
        });

        // Print button
        const printBtn = document.createElement('button');
        printBtn.className = 'btn btn-secondary';
        printBtn.id = 'print-btn';
        printBtn.disabled = true;
        printBtn.title = 'Print (Ctrl+P)';
        printBtn.innerHTML = `
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path>
            </svg>
        `;

        printBtn.addEventListener('click', () => {
            this.exportManager.print();
        });

        toolbar.insertBefore(printBtn, toolbar.firstChild);
        toolbar.insertBefore(exportHTMLBtn, toolbar.firstChild);

        // Update button states when preview is shown
        const updateExportButtons = () => {
            const hasContent = this.currentHTML !== null;
            exportHTMLBtn.disabled = !hasContent;
            printBtn.disabled = !hasContent;
        };

        // Store reference for later updates
        this.updateExportButtons = updateExportButtons;

        // Show export HTML button on larger screens
        const mediaQuery = window.matchMedia('(min-width: 1024px)');
        const handleMediaChange = (e) => {
            exportHTMLBtn.style.display = e.matches ? 'inline-flex' : 'none';
        };
        handleMediaChange(mediaQuery);
        mediaQuery.addEventListener('change', handleMediaChange);
    }

    /**
     * Cleanup
     */
    destroy() {
        this.uiController.destroy();
        this.fileHandler.clear();
        if (this.keyboardShortcuts) {
            this.keyboardShortcuts.disable();
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new MarkdownToPDFApp();
    app.init();

    // Expose app instance for debugging
    window.mdToPdfApp = app;
});

export default MarkdownToPDFApp;

