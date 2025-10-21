# Markdown to PDF Converter

Welcome to the **Markdown to PDF Converter**! This is a powerful tool that transforms your Markdown documents into beautiful, professional PDF files.

## Features

### 🎨 Multiple Themes
Choose from six carefully crafted themes:
- **Classic** - Traditional serif typography
- **Modern** - Clean sans-serif design
- **Minimal** - Simple and elegant
- **Elegant** - Refined book-like appearance
- **Dark** - Easy on the eyes
- **Sepia** - Vintage paper feel

### ⚙️ Customizable Settings
- Adjust font size (8-18pt)
- Control line height (1.0-2.5)
- Set page margins (small, medium, large)
- Choose orientation (portrait/landscape)
- Optional page numbers
- Auto-generated table of contents

## Supported Markdown Features

### Text Formatting
You can make text **bold**, *italic*, or ***both***. You can also use ~~strikethrough~~.

### Code Blocks

Inline code: `const greeting = "Hello World";`

Code block with syntax highlighting:

```javascript
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10)); // Output: 55
```

Python example:
```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

### Lists

#### Unordered List
- First item
- Second item
  - Nested item 1
  - Nested item 2
- Third item

#### Ordered List
1. First step
2. Second step
3. Third step
   1. Sub-step A
   2. Sub-step B

### Tables

| Feature | Supported | Notes |
|---------|-----------|-------|
| Headers | ✅ | H1-H6 |
| Lists | ✅ | Ordered & Unordered |
| Code | ✅ | Inline & Blocks |
| Tables | ✅ | Full support |
| Images | ✅ | With captions |
| Links | ✅ | Internal & External |

### Blockquotes

> "The best way to predict the future is to invent it."
> 
> — Alan Kay

> **Note:** This is a multi-line blockquote that demonstrates how longer quotes are rendered in the final PDF document. It maintains proper formatting and styling.

### Links

- [Visit GitHub](https://github.com)
- [Learn Markdown](https://www.markdownguide.org)
- [Read the Documentation](#documentation)

### Horizontal Rules

Use horizontal rules to separate sections:

---

## Advanced Features

### Mathematical Expressions
While basic Markdown doesn't support math, you can describe formulas:
- The Pythagorean theorem: a² + b² = c²
- Einstein's equation: E = mc²

### Task Lists
- [x] Design the interface
- [x] Implement Markdown parser
- [x] Add PDF generation
- [x] Create theme system
- [ ] Add export templates
- [ ] Implement batch conversion

## Tips for Best Results

1. **Use headers hierarchically** - Don't skip levels (e.g., H1 → H3)
2. **Keep paragraphs concise** - Shorter paragraphs are easier to read
3. **Use lists for sequential information** - Helps with scanning
4. **Add tables for data** - Present information clearly
5. **Include code blocks** - Use syntax highlighting for code

## Getting Started

1. Upload your Markdown file
2. Choose your preferred theme
3. Adjust settings as needed
4. Generate preview
5. Download your PDF

That's it! Your beautiful PDF is ready to share.

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + O` | Open file |
| `Ctrl/Cmd + S` | Download PDF |
| `Ctrl/Cmd + P` | Print preview |
| `Escape` | Clear selection |

## About

This converter uses:
- **Marked.js** for Markdown parsing
- **html2pdf.js** for PDF generation
- **Custom themes** for beautiful styling

---

**Thank you for using Markdown to PDF Converter!**

*Made with ❤️ for the Markdown community*

