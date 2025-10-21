// Settings Manager Module
import { CONFIG } from './config.js';
import { storage } from './utils.js';

export class SettingsManager {
    constructor() {
        this.settings = { ...CONFIG.DEFAULT_SETTINGS };
        this.loadSettings();
        this.changeCallbacks = [];
    }

    /**
     * Load settings from localStorage
     */
    loadSettings() {
        const saved = storage.get('pdf-settings');
        if (saved) {
            this.settings = { ...this.settings, ...saved };
        }
    }

    /**
     * Save settings to localStorage
     */
    saveSettings() {
        storage.set('pdf-settings', this.settings);
    }

    /**
     * Get all settings
     */
    getAll() {
        return { ...this.settings };
    }

    /**
     * Get specific setting
     */
    get(key) {
        return this.settings[key];
    }

    /**
     * Set specific setting
     */
    set(key, value) {
        const oldValue = this.settings[key];
        this.settings[key] = value;
        this.saveSettings();
        
        // Trigger callbacks
        this.triggerChange(key, value, oldValue);
    }

    /**
     * Update multiple settings
     */
    update(newSettings) {
        const changes = {};
        
        Object.keys(newSettings).forEach(key => {
            if (this.settings[key] !== newSettings[key]) {
                changes[key] = {
                    old: this.settings[key],
                    new: newSettings[key]
                };
                this.settings[key] = newSettings[key];
            }
        });

        this.saveSettings();

        // Trigger callbacks for all changes
        Object.keys(changes).forEach(key => {
            this.triggerChange(key, changes[key].new, changes[key].old);
        });
    }

    /**
     * Reset to defaults
     */
    reset() {
        this.settings = { ...CONFIG.DEFAULT_SETTINGS };
        this.saveSettings();
        this.triggerChange('*', this.settings, {});
    }

    /**
     * Subscribe to setting changes
     */
    onChange(callback) {
        this.changeCallbacks.push(callback);
        return () => {
            this.changeCallbacks = this.changeCallbacks.filter(cb => cb !== callback);
        };
    }

    /**
     * Trigger change callbacks
     */
    triggerChange(key, newValue, oldValue) {
        this.changeCallbacks.forEach(callback => {
            callback(key, newValue, oldValue, this.settings);
        });
    }

    /**
     * Get theme configuration
     */
    getThemeConfig() {
        return CONFIG.THEMES[this.settings.theme] || CONFIG.THEMES.modern;
    }

    /**
     * Get available themes
     */
    getAvailableThemes() {
        return Object.keys(CONFIG.THEMES).map(key => ({
            value: key,
            label: CONFIG.THEMES[key].name
        }));
    }

    /**
     * Validate settings
     */
    validate() {
        const errors = [];

        // Validate font size
        if (this.settings.fontSize < 8 || this.settings.fontSize > 24) {
            errors.push('Font size must be between 8 and 24');
        }

        // Validate line height
        if (this.settings.lineHeight < 1 || this.settings.lineHeight > 3) {
            errors.push('Line height must be between 1 and 3');
        }

        // Validate theme
        if (!CONFIG.THEMES[this.settings.theme]) {
            errors.push('Invalid theme selected');
        }

        // Validate margin
        if (!CONFIG.PDF.MARGINS[this.settings.margin]) {
            errors.push('Invalid margin selected');
        }

        // Validate orientation
        if (!CONFIG.PDF.ORIENTATIONS.includes(this.settings.orientation)) {
            errors.push('Invalid orientation selected');
        }

        return {
            valid: errors.length === 0,
            errors
        };
    }

    /**
     * Export settings as JSON
     */
    export() {
        return JSON.stringify(this.settings, null, 2);
    }

    /**
     * Import settings from JSON
     */
    import(jsonString) {
        try {
            const imported = JSON.parse(jsonString);
            this.update(imported);
            return true;
        } catch (err) {
            console.error('Failed to import settings:', err);
            return false;
        }
    }

    /**
     * Get settings for PDF generation
     */
    getPDFSettings() {
        return {
            theme: this.settings.theme,
            fontSize: this.settings.fontSize,
            lineHeight: this.settings.lineHeight,
            margin: this.settings.margin,
            orientation: this.settings.orientation,
            pageNumbers: this.settings.pageNumbers,
            tableOfContents: this.settings.tableOfContents
        };
    }

    /**
     * Apply settings to UI elements
     */
    applyToUI() {
        // Theme select
        const themeSelect = document.getElementById('theme-select');
        if (themeSelect) {
            themeSelect.value = this.settings.theme;
        }

        // Font size
        const fontSizeInput = document.getElementById('font-size');
        const fontSizeValue = document.getElementById('font-size-value');
        if (fontSizeInput) {
            fontSizeInput.value = this.settings.fontSize;
        }
        if (fontSizeValue) {
            fontSizeValue.textContent = this.settings.fontSize;
        }

        // Line height
        const lineHeightInput = document.getElementById('line-height');
        const lineHeightValue = document.getElementById('line-height-value');
        if (lineHeightInput) {
            lineHeightInput.value = this.settings.lineHeight;
        }
        if (lineHeightValue) {
            lineHeightValue.textContent = this.settings.lineHeight.toFixed(1);
        }

        // Margin
        const marginSelect = document.getElementById('margin-select');
        if (marginSelect) {
            marginSelect.value = this.settings.margin;
        }

        // Orientation
        const orientationSelect = document.getElementById('orientation-select');
        if (orientationSelect) {
            orientationSelect.value = this.settings.orientation;
        }

        // Page numbers
        const pageNumbersToggle = document.getElementById('page-numbers-toggle');
        if (pageNumbersToggle) {
            pageNumbersToggle.checked = this.settings.pageNumbers;
        }

        // TOC
        const tocToggle = document.getElementById('toc-toggle');
        if (tocToggle) {
            tocToggle.checked = this.settings.tableOfContents;
        }
    }
}

export default SettingsManager;

