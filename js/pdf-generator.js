// PDF Generation Module
import { CONFIG } from './config.js';
import { showToast } from './utils.js';

export class PDFGenerator {
    constructor() {
        this.html2pdfInstance = null;
        this.currentSettings = { ...CONFIG.DEFAULT_SETTINGS };
    }

    /**
     * Update settings
     */
    updateSettings(settings) {
        this.currentSettings = { ...this.currentSettings, ...settings };
    }

    /**
     * Get current theme configuration
     */
    getThemeConfig() {
        return CONFIG.THEMES[this.currentSettings.theme] || CONFIG.THEMES.modern;
    }

    /**
     * Apply theme styles to HTML content
     */
    applyThemeStyles(htmlContent) {
        const theme = this.getThemeConfig();
        
        const styledHTML = `
            <div class="pdf-content" style="
                font-family: ${theme.fontFamily};
                font-size: ${this.currentSettings.fontSize}pt;
                line-height: ${this.currentSettings.lineHeight};
                color: ${theme.color};
                background-color: ${theme.backgroundColor};
            ">
                ${htmlContent}
            </div>
            <style>
                .pdf-content {
                    padding: 20px;
                }
                
                .pdf-content h1,
                .pdf-content h2,
                .pdf-content h3,
                .pdf-content h4,
                .pdf-content h5,
                .pdf-content h6 {
                    color: ${theme.headingColor};
                    font-weight: bold;
                    margin-top: 1.5em;
                    margin-bottom: 0.5em;
                    line-height: 1.3;
                }
                
                .pdf-content h1 {
                    font-size: 2em;
                    border-bottom: 2px solid ${theme.color};
                    padding-bottom: 0.3em;
                }
                
                .pdf-content h2 {
                    font-size: 1.75em;
                    border-bottom: 1px solid ${theme.color};
                    padding-bottom: 0.3em;
                }
                
                .pdf-content h3 { font-size: 1.5em; }
                .pdf-content h4 { font-size: 1.25em; }
                .pdf-content h5 { font-size: 1.125em; }
                .pdf-content h6 { font-size: 1em; opacity: 0.8; }
                
                .pdf-content p {
                    margin: 1em 0;
                }
                
                .pdf-content a {
                    color: ${theme.linkColor};
                    text-decoration: underline;
                }
                
                .pdf-content ul,
                .pdf-content ol {
                    margin: 1em 0;
                    padding-left: 2em;
                }
                
                .pdf-content li {
                    margin: 0.5em 0;
                }
                
                .pdf-content blockquote {
                    margin: 1.5em 0;
                    padding: 1em 1.5em;
                    border-left: 4px solid ${theme.linkColor};
                    background-color: ${theme.codeBackground};
                    font-style: italic;
                }
                
                .pdf-content code {
                    font-family: ${theme.codeFontFamily};
                    background-color: ${theme.codeBackground};
                    padding: 0.2em 0.4em;
                    border-radius: 3px;
                    font-size: 0.9em;
                }
                
                .pdf-content pre {
                    margin: 1.5em 0;
                    padding: 1em;
                    background-color: ${theme.codeBackground};
                    border-radius: 5px;
                    overflow-x: auto;
                }
                
                .pdf-content pre code {
                    background-color: transparent;
                    padding: 0;
                    font-size: 0.85em;
                    line-height: 1.5;
                }
                
                .pdf-content table {
                    width: 100%;
                    margin: 1.5em 0;
                    border-collapse: collapse;
                }
                
                .pdf-content th,
                .pdf-content td {
                    padding: 0.75em 1em;
                    border: 1px solid ${theme.color};
                    text-align: left;
                }
                
                .pdf-content th {
                    background-color: ${theme.codeBackground};
                    font-weight: bold;
                }
                
                .pdf-content img {
                    max-width: 100%;
                    height: auto;
                    margin: 1.5em 0;
                }
                
                .pdf-content hr {
                    margin: 2em 0;
                    border: 0;
                    border-top: 1px solid ${theme.color};
                }
                
                .pdf-content strong {
                    font-weight: bold;
                }
                
                .pdf-content em {
                    font-style: italic;
                }
                
                .pdf-content del {
                    text-decoration: line-through;
                }
                
                /* Table of Contents */
                .table-of-contents {
                    margin: 2em 0;
                    padding: 1.5em;
                    background-color: ${theme.codeBackground};
                    border-radius: 5px;
                    page-break-after: always;
                }
                
                .table-of-contents h2 {
                    margin-top: 0;
                    border-bottom: none;
                }
                
                .table-of-contents ul {
                    list-style: none;
                    padding-left: 0;
                }
                
                .table-of-contents ul ul {
                    padding-left: 1.5em;
                }
                
                .table-of-contents a {
                    text-decoration: none;
                }
                
                .table-of-contents a:hover {
                    text-decoration: underline;
                }
                
                /* Page breaks */
                .page-break {
                    page-break-after: always;
                }
                
                /* Header and Footer */
                .pdf-header,
                .pdf-footer {
                    font-size: 0.8em;
                    color: ${theme.color};
                    opacity: 0.6;
                }
                
                @media print {
                    .pdf-content {
                        padding: 0;
                    }
                }
            </style>
        `;
        
        return styledHTML;
    }

    /**
     * Add header and footer if enabled
     */
    addHeaderFooter(htmlContent) {
        let content = htmlContent;
        
        if (this.currentSettings.headerText) {
            content = `
                <div class="pdf-header" style="text-align: center; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #ccc;">
                    ${this.currentSettings.headerText}
                </div>
                ${content}
            `;
        }
        
        if (this.currentSettings.footerText) {
            content = `
                ${content}
                <div class="pdf-footer" style="text-align: center; margin-top: 20px; padding-top: 10px; border-top: 1px solid #ccc;">
                    ${this.currentSettings.footerText}
                </div>
            `;
        }
        
        return content;
    }

    /**
     * Generate PDF from HTML content
     */
    async generate(htmlContent, filename = 'document.pdf', progressCallback = null) {
        try {
            if (typeof html2pdf === 'undefined') {
                throw new Error('html2pdf library not loaded');
            }

            // Apply theme styles
            let styledContent = this.applyThemeStyles(htmlContent);
            
            // Add header/footer
            styledContent = this.addHeaderFooter(styledContent);

            // Create temporary container
            const container = document.createElement('div');
            container.style.position = 'absolute';
            container.style.left = '-9999px';
            container.style.top = '-9999px';
            container.innerHTML = styledContent;
            document.body.appendChild(container);

            // Get margin configuration
            const marginKey = this.currentSettings.margin;
            const margins = CONFIG.PDF.MARGINS[marginKey] || CONFIG.PDF.MARGINS.medium;

            // PDF options
            const opt = {
                margin: margins,
                filename: filename,
                image: { 
                    type: 'jpeg', 
                    quality: CONFIG.PDF.IMAGE_QUALITY 
                },
                html2canvas: { 
                    scale: CONFIG.PDF.SCALE,
                    useCORS: true,
                    letterRendering: true,
                    logging: false
                },
                jsPDF: { 
                    unit: 'in', 
                    format: CONFIG.PDF.FORMAT,
                    orientation: this.currentSettings.orientation,
                    compress: true
                },
                pagebreak: { 
                    mode: ['avoid-all', 'css', 'legacy'],
                    before: '.page-break'
                }
            };

            // Generate PDF
            if (progressCallback) {
                progressCallback(0);
            }

            await html2pdf()
                .set(opt)
                .from(container)
                .toPdf()
                .get('pdf')
                .then((pdf) => {
                    // Add page numbers if enabled
                    if (this.currentSettings.pageNumbers) {
                        const totalPages = pdf.internal.getNumberOfPages();
                        for (let i = 1; i <= totalPages; i++) {
                            pdf.setPage(i);
                            pdf.setFontSize(9);
                            pdf.setTextColor(128);
                            pdf.text(
                                `Page ${i} of ${totalPages}`,
                                pdf.internal.pageSize.getWidth() / 2,
                                pdf.internal.pageSize.getHeight() - 0.3,
                                { align: 'center' }
                            );
                        }
                    }
                    if (progressCallback) {
                        progressCallback(100);
                    }
                })
                .save();

            // Clean up
            document.body.removeChild(container);

            showToast(CONFIG.MESSAGES.SUCCESS, 'success');
            return true;

        } catch (error) {
            console.error('PDF generation error:', error);
            showToast(CONFIG.MESSAGES.PDF_ERROR, 'error');
            throw error;
        }
    }

    /**
     * Generate PDF preview (base64)
     */
    async generatePreview(htmlContent) {
        try {
            if (typeof html2pdf === 'undefined') {
                throw new Error('html2pdf library not loaded');
            }

            let styledContent = this.applyThemeStyles(htmlContent);
            styledContent = this.addHeaderFooter(styledContent);

            const container = document.createElement('div');
            container.style.position = 'absolute';
            container.style.left = '-9999px';
            container.innerHTML = styledContent;
            document.body.appendChild(container);

            const marginKey = this.currentSettings.margin;
            const margins = CONFIG.PDF.MARGINS[marginKey] || CONFIG.PDF.MARGINS.medium;

            const opt = {
                margin: margins,
                html2canvas: { 
                    scale: 1,
                    useCORS: true 
                },
                jsPDF: { 
                    unit: 'in', 
                    format: CONFIG.PDF.FORMAT,
                    orientation: this.currentSettings.orientation 
                }
            };

            const pdfBlob = await html2pdf()
                .set(opt)
                .from(container)
                .outputPdf('blob');

            document.body.removeChild(container);

            return URL.createObjectURL(pdfBlob);

        } catch (error) {
            console.error('PDF preview generation error:', error);
            return null;
        }
    }
}

export default PDFGenerator;

