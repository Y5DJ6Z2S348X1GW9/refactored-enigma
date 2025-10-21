// Configuration and Constants
export const CONFIG = {
    // Supported file types
    SUPPORTED_EXTENSIONS: ['.md', '.markdown'],
    MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
    
    // PDF Settings
    PDF: {
        FORMAT: 'a4',
        ORIENTATIONS: ['portrait', 'landscape'],
        DEFAULT_ORIENTATION: 'portrait',
        MARGINS: {
            small: [0.5, 0.5, 0.5, 0.5],
            medium: [0.75, 0.75, 0.75, 0.75],
            large: [1, 1, 1, 1]
        },
        DEFAULT_MARGIN: 'medium',
        IMAGE_QUALITY: 0.98,
        SCALE: 2
    },
    
    // Themes
    THEMES: {
        classic: {
            name: 'Classic',
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 12,
            lineHeight: 1.8,
            color: '#2c3e50',
            backgroundColor: '#ffffff',
            headingColor: '#1a202c',
            linkColor: '#3182ce',
            codeBackground: '#f7fafc',
            codeFontFamily: 'Consolas, Monaco, monospace'
        },
        modern: {
            name: 'Modern',
            fontFamily: '"Helvetica Neue", Arial, sans-serif',
            fontSize: 11,
            lineHeight: 1.7,
            color: '#1a202c',
            backgroundColor: '#ffffff',
            headingColor: '#0f172a',
            linkColor: '#2563eb',
            codeBackground: '#f1f5f9',
            codeFontFamily: '"JetBrains Mono", monospace'
        },
        minimal: {
            name: 'Minimal',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 11,
            lineHeight: 1.6,
            color: '#0f172a',
            backgroundColor: '#ffffff',
            headingColor: '#000000',
            linkColor: '#3b82f6',
            codeBackground: '#e2e8f0',
            codeFontFamily: 'monospace'
        },
        elegant: {
            name: 'Elegant',
            fontFamily: 'Palatino, "Book Antiqua", serif',
            fontSize: 12,
            lineHeight: 1.8,
            color: '#374151',
            backgroundColor: '#ffffff',
            headingColor: '#1f2937',
            linkColor: '#4f46e5',
            codeBackground: '#f9fafb',
            codeFontFamily: 'Courier, monospace'
        },
        dark: {
            name: 'Dark',
            fontFamily: 'system-ui, sans-serif',
            fontSize: 11,
            lineHeight: 1.7,
            color: '#e2e8f0',
            backgroundColor: '#1e293b',
            headingColor: '#f1f5f9',
            linkColor: '#60a5fa',
            codeBackground: '#0f172a',
            codeFontFamily: 'monospace'
        },
        sepia: {
            name: 'Sepia',
            fontFamily: 'Georgia, serif',
            fontSize: 12,
            lineHeight: 1.8,
            color: '#5c4d3d',
            backgroundColor: '#f3ecdc',
            headingColor: '#3d2f1f',
            linkColor: '#8b6914',
            codeBackground: '#e8dcc4',
            codeFontFamily: 'Courier, monospace'
        }
    },
    
    // Default Settings
    DEFAULT_SETTINGS: {
        theme: 'modern',
        fontSize: 11,
        lineHeight: 1.7,
        margin: 'medium',
        orientation: 'portrait',
        pageNumbers: true,
        syntaxHighlight: true,
        tableOfContents: false,
        headerText: '',
        footerText: ''
    },
    
    // Markdown Options
    MARKDOWN: {
        gfm: true,
        breaks: true,
        headerIds: true,
        mangle: false,
        sanitize: false
    },
    
    // UI Messages
    MESSAGES: {
        NO_FILE: 'Please select a Markdown file first',
        INVALID_FILE: 'Invalid file type. Please select a .md or .markdown file',
        FILE_TOO_LARGE: 'File is too large. Maximum size is 10MB',
        READ_ERROR: 'An error occurred while reading the file',
        PARSE_ERROR: 'An error occurred while parsing Markdown',
        PDF_ERROR: 'An error occurred during PDF generation',
        SUCCESS: 'PDF generated successfully!'
    }
};

// Export default
export default CONFIG;

