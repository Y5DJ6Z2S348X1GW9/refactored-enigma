// File Handling Module
import { CONFIG } from './config.js';
import { isValidFileExtension, formatFileSize, showToast } from './utils.js';

export class FileHandler {
    constructor() {
        this.currentFile = null;
        this.fileContent = null;
        this.callbacks = {
            onFileSelected: null,
            onFileRead: null,
            onError: null
        };
    }

    /**
     * Set callback functions
     */
    on(event, callback) {
        if (this.callbacks.hasOwnProperty(`on${event.charAt(0).toUpperCase()}${event.slice(1)}`)) {
            this.callbacks[`on${event.charAt(0).toUpperCase()}${event.slice(1)}`] = callback;
        }
    }

    /**
     * Handle file selection
     */
    handleFileSelect(file) {
        // Validate file
        if (!file) {
            this.triggerError(CONFIG.MESSAGES.NO_FILE);
            return false;
        }

        // Check file extension
        if (!isValidFileExtension(file.name, CONFIG.SUPPORTED_EXTENSIONS)) {
            this.triggerError(CONFIG.MESSAGES.INVALID_FILE);
            return false;
        }

        // Check file size
        if (file.size > CONFIG.MAX_FILE_SIZE) {
            this.triggerError(CONFIG.MESSAGES.FILE_TOO_LARGE);
            return false;
        }

        this.currentFile = file;

        if (this.callbacks.onFileSelected) {
            this.callbacks.onFileSelected({
                name: file.name,
                size: formatFileSize(file.size),
                type: file.type
            });
        }

        return true;
    }

    /**
     * Read file content
     */
    async readFile() {
        if (!this.currentFile) {
            this.triggerError(CONFIG.MESSAGES.NO_FILE);
            return null;
        }

        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                this.fileContent = e.target.result;
                
                if (this.callbacks.onFileRead) {
                    this.callbacks.onFileRead(this.fileContent);
                }

                resolve(this.fileContent);
            };

            reader.onerror = (e) => {
                console.error('File reading error:', e);
                this.triggerError(CONFIG.MESSAGES.READ_ERROR);
                reject(e);
            };

            reader.readAsText(this.currentFile);
        });
    }

    /**
     * Get current file info
     */
    getFileInfo() {
        if (!this.currentFile) return null;

        return {
            name: this.currentFile.name,
            size: this.currentFile.size,
            sizeFormatted: formatFileSize(this.currentFile.size),
            type: this.currentFile.type,
            lastModified: new Date(this.currentFile.lastModified)
        };
    }

    /**
     * Get suggested PDF filename
     */
    getPDFFilename() {
        if (!this.currentFile) return 'document.pdf';
        return this.currentFile.name.replace(/\.(md|markdown)$/i, '.pdf');
    }

    /**
     * Clear current file
     */
    clear() {
        this.currentFile = null;
        this.fileContent = null;
    }

    /**
     * Trigger error callback
     */
    triggerError(message) {
        if (this.callbacks.onError) {
            this.callbacks.onError(message);
        }
        showToast(message, 'error');
    }
}

/**
 * Setup drag and drop
 */
export function setupDragAndDrop(dropZone, onFileDrop) {
    if (!dropZone) return;

    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });

    // Highlight drop zone when item is dragged over it
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.add('drag-over');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.remove('drag-over');
        }, false);
    });

    // Handle dropped files
    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;

        if (files.length > 0) {
            onFileDrop(files[0]);
        }
    }, false);
}

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

export default FileHandler;

