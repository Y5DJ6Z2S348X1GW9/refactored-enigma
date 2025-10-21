// Theme Switcher Module (for UI dark mode, not PDF themes)
import { storage, showToast } from './utils.js';

export class ThemeSwitcher {
    constructor() {
        this.currentTheme = this.loadTheme();
        this.callbacks = [];
    }

    /**
     * Load saved theme
     */
    loadTheme() {
        const saved = storage.get('ui-theme');
        if (saved) {
            return saved;
        }

        // Check system preference
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }

        return 'light';
    }

    /**
     * Save theme
     */
    saveTheme(theme) {
        storage.set('ui-theme', theme);
    }

    /**
     * Apply theme
     */
    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.currentTheme = theme;
        this.saveTheme(theme);
        this.notifyCallbacks(theme);
    }

    /**
     * Toggle theme
     */
    toggle() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(newTheme);
        showToast(`${newTheme === 'dark' ? '🌙' : '☀️'} ${newTheme === 'dark' ? 'Dark' : 'Light'} mode activated`, 'info');
    }

    /**
     * Get current theme
     */
    getCurrent() {
        return this.currentTheme;
    }

    /**
     * Subscribe to theme changes
     */
    onChange(callback) {
        this.callbacks.push(callback);
        return () => {
            this.callbacks = this.callbacks.filter(cb => cb !== callback);
        };
    }

    /**
     * Notify callbacks
     */
    notifyCallbacks(theme) {
        this.callbacks.forEach(callback => callback(theme));
    }

    /**
     * Initialize theme
     */
    init() {
        this.applyTheme(this.currentTheme);

        // Listen for system theme changes
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                const systemTheme = e.matches ? 'dark' : 'light';
                if (confirm(`System theme changed to ${systemTheme}. Apply to this app?`)) {
                    this.applyTheme(systemTheme);
                }
            });
        }
    }

    /**
     * Add theme toggle button to UI
     */
    addToggleButton() {
        const header = document.querySelector('.header-content');
        if (!header) return;

        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'btn btn-icon';
        toggleBtn.id = 'theme-toggle';
        toggleBtn.title = 'Toggle theme (Alt+T)';
        toggleBtn.setAttribute('aria-label', 'Toggle theme');

        const updateIcon = (theme) => {
            if (theme === 'dark') {
                toggleBtn.innerHTML = `
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                    </svg>
                `;
            } else {
                toggleBtn.innerHTML = `
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                    </svg>
                `;
            }
        };

        updateIcon(this.currentTheme);

        toggleBtn.addEventListener('click', () => {
            this.toggle();
            updateIcon(this.currentTheme);
        });

        this.onChange((theme) => {
            updateIcon(theme);
        });

        header.appendChild(toggleBtn);
    }
}

export default ThemeSwitcher;

