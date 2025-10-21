// Export Manager Module
import { downloadFile, showToast } from './utils.js';

export class ExportManager {
    constructor() {
        this.currentContent = null;
        this.currentMarkdown = null;
    }

    /**
     * Set content for export
     */
    setContent(html, markdown) {
        this.currentContent = html;
        this.currentMarkdown = markdown;
    }

    /**
     * Export as HTML file
     */
    exportHTML(filename = 'document.html') {
        if (!this.currentContent) {
            showToast('No content to export', 'warning');
            return false;
        }

        const html = this.generateStandaloneHTML(this.currentContent);
        downloadFile(html, filename, 'text/html');
        showToast('HTML exported successfully!', 'success');
        return true;
    }

    /**
     * Export as Markdown file
     */
    exportMarkdown(filename = 'document.md') {
        if (!this.currentMarkdown) {
            showToast('No markdown content available', 'warning');
            return false;
        }

        downloadFile(this.currentMarkdown, filename, 'text/markdown');
        showToast('Markdown exported successfully!', 'success');
        return true;
    }

    /**
     * Generate standalone HTML with embedded styles
     */
    generateStandaloneHTML(content) {
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Markdown Document</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.7;
            color: #1a202c;
            background: #ffffff;
            padding: 2rem;
        }

        .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 3rem;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
            border-radius: 8px;
        }

        h1, h2, h3, h4, h5, h6 {
            font-weight: 700;
            line-height: 1.3;
            margin-top: 1.5em;
            margin-bottom: 0.5em;
            color: #0f172a;
        }

        h1 {
            font-size: 2.25em;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 0.3em;
        }

        h2 {
            font-size: 1.875em;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 0.3em;
        }

        h3 { font-size: 1.5em; }
        h4 { font-size: 1.25em; }
        h5 { font-size: 1.125em; }
        h6 { font-size: 1em; opacity: 0.8; }

        p {
            margin: 1em 0;
        }

        a {
            color: #2563eb;
            text-decoration: underline;
            transition: color 0.2s;
        }

        a:hover {
            color: #1d4ed8;
        }

        ul, ol {
            margin: 1em 0;
            padding-left: 2em;
        }

        li {
            margin: 0.5em 0;
        }

        blockquote {
            margin: 1.5em 0;
            padding: 1em 1.5em;
            border-left: 4px solid #3b82f6;
            background: #f8fafc;
            font-style: italic;
            color: #475569;
        }

        code {
            font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
            background: #f1f5f9;
            padding: 0.2em 0.4em;
            border-radius: 3px;
            font-size: 0.9em;
            color: #dc2626;
        }

        pre {
            margin: 1.5em 0;
            padding: 1.5em;
            background: #1e293b;
            border-radius: 8px;
            overflow-x: auto;
        }

        pre code {
            background: transparent;
            padding: 0;
            color: #f8f8f2;
            font-size: 0.95em;
            line-height: 1.5;
        }

        table {
            width: 100%;
            margin: 1.5em 0;
            border-collapse: collapse;
            overflow: hidden;
            border-radius: 8px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        th, td {
            padding: 0.75em 1em;
            border: 1px solid #e2e8f0;
            text-align: left;
        }

        th {
            background: #f1f5f9;
            font-weight: 600;
            color: #0f172a;
        }

        tr:nth-child(even) {
            background: #f8fafc;
        }

        img {
            max-width: 100%;
            height: auto;
            border-radius: 8px;
            margin: 1.5em 0;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        hr {
            margin: 2em 0;
            border: 0;
            border-top: 2px solid #e2e8f0;
        }

        strong {
            font-weight: 700;
            color: #0f172a;
        }

        em {
            font-style: italic;
        }

        del {
            text-decoration: line-through;
            color: #64748b;
        }

        @media (max-width: 768px) {
            body {
                padding: 1rem;
            }

            .container {
                padding: 1.5rem;
            }

            h1 { font-size: 1.75em; }
            h2 { font-size: 1.5em; }
            h3 { font-size: 1.25em; }
        }

        @media print {
            body {
                background: white;
                padding: 0;
            }

            .container {
                box-shadow: none;
                padding: 0;
            }

            a {
                color: #1a202c;
                text-decoration: none;
            }

            a::after {
                content: " (" attr(href) ")";
                font-size: 0.8em;
                color: #64748b;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        ${content}
    </div>
</body>
</html>`;
    }

    /**
     * Print current content
     */
    print() {
        if (!this.currentContent) {
            showToast('No content to print', 'warning');
            return false;
        }

        const printWindow = window.open('', '_blank');
        if (!printWindow) {
            showToast('Please allow popups to print', 'error');
            return false;
        }

        printWindow.document.write(this.generateStandaloneHTML(this.currentContent));
        printWindow.document.close();

        // Wait for content to load, then print
        printWindow.onload = () => {
            printWindow.print();
            // Don't close automatically - let user close it
        };

        return true;
    }

    /**
     * Copy HTML to clipboard
     */
    async copyHTML() {
        if (!this.currentContent) {
            showToast('No content to copy', 'warning');
            return false;
        }

        try {
            await navigator.clipboard.writeText(this.currentContent);
            showToast('HTML copied to clipboard!', 'success');
            return true;
        } catch (err) {
            console.error('Copy failed:', err);
            showToast('Failed to copy to clipboard', 'error');
            return false;
        }
    }

    /**
     * Copy Markdown to clipboard
     */
    async copyMarkdown() {
        if (!this.currentMarkdown) {
            showToast('No markdown content available', 'warning');
            return false;
        }

        try {
            await navigator.clipboard.writeText(this.currentMarkdown);
            showToast('Markdown copied to clipboard!', 'success');
            return true;
        } catch (err) {
            console.error('Copy failed:', err);
            showToast('Failed to copy to clipboard', 'error');
            return false;
        }
    }

    /**
     * Get content statistics
     */
    getStatistics() {
        if (!this.currentMarkdown) {
            return null;
        }

        const lines = this.currentMarkdown.split('\n').length;
        const words = this.currentMarkdown.split(/\s+/).filter(w => w.length > 0).length;
        const characters = this.currentMarkdown.length;
        const charactersNoSpaces = this.currentMarkdown.replace(/\s/g, '').length;

        // Count headers
        const headers = (this.currentMarkdown.match(/^#{1,6}\s/gm) || []).length;

        // Count code blocks
        const codeBlocks = (this.currentMarkdown.match(/```/g) || []).length / 2;

        // Count links
        const links = (this.currentMarkdown.match(/\[.*?\]\(.*?\)/g) || []).length;

        // Count images
        const images = (this.currentMarkdown.match(/!\[.*?\]\(.*?\)/g) || []).length;

        return {
            lines,
            words,
            characters,
            charactersNoSpaces,
            headers,
            codeBlocks,
            links,
            images
        };
    }
}

export default ExportManager;

