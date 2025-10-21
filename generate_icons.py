from PIL import Image, ImageDraw, ImageFont
import math
import os

# Create assets directory
os.makedirs('assets', exist_ok=True)

def create_logo(size=256):
    """Create main logo with gradient background"""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Gradient background circle
    for i in range(size // 2):
        opacity = int(255 * (1 - i / (size / 2)))
        color = (59, 130, 246, opacity)  # Blue gradient
        draw.ellipse([i, i, size - i, size - i], fill=color)
    
    # Draw MD icon
    margin = size // 4
    # Letter M
    draw.polygon([
        (margin, margin + size // 6),
        (margin, size - margin),
        (margin + size // 12, size - margin),
        (margin + size // 12, margin + size // 4),
        (size // 2, margin + size // 3),
        (size - margin - size // 12, margin + size // 4),
        (size - margin - size // 12, size - margin),
        (size - margin, size - margin),
        (size - margin, margin + size // 6)
    ], fill=(255, 255, 255, 255))
    
    # Arrow pointing down
    arrow_y = size // 2 + size // 8
    arrow_size = size // 10
    draw.polygon([
        (size // 2 - arrow_size, arrow_y),
        (size // 2 + arrow_size, arrow_y),
        (size // 2, arrow_y + arrow_size)
    ], fill=(255, 255, 255, 255))
    
    img.save('assets/logo.png', 'PNG')
    img.thumbnail((64, 64), Image.Resampling.LANCZOS)
    img.save('assets/logo-small.png', 'PNG')

def create_upload_icon(size=128):
    """Create upload icon"""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Cloud shape
    cloud_color = (59, 130, 246, 255)
    # Bottom rectangle
    draw.ellipse([size // 6, size // 2, size * 5 // 6, size * 4 // 5], fill=cloud_color)
    # Left circle
    draw.ellipse([size // 8, size // 3, size // 2, size * 3 // 4], fill=cloud_color)
    # Right circle
    draw.ellipse([size // 2, size // 3, size * 7 // 8, size * 3 // 4], fill=cloud_color)
    # Top circle
    draw.ellipse([size // 3, size // 5, size * 2 // 3, size * 3 // 5], fill=cloud_color)
    
    # Upload arrow (white)
    arrow_color = (255, 255, 255, 255)
    center_x = size // 2
    arrow_top = size // 3
    arrow_bottom = size * 2 // 3
    arrow_width = size // 8
    
    # Arrow shaft
    draw.rectangle([center_x - size // 20, arrow_top + size // 8, center_x + size // 20, arrow_bottom], fill=arrow_color)
    
    # Arrow head
    draw.polygon([
        (center_x, arrow_top),
        (center_x - arrow_width, arrow_top + size // 8),
        (center_x + arrow_width, arrow_top + size // 8)
    ], fill=arrow_color)
    
    img.save('assets/upload-icon.png', 'PNG')

def create_preview_icon(size=128):
    """Create preview icon"""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Document shape
    doc_color = (99, 102, 241, 255)  # Indigo
    margin = size // 6
    
    # Main rectangle
    draw.rectangle([margin, margin, size - margin, size - margin], fill=doc_color)
    
    # Folded corner
    corner_size = size // 5
    draw.polygon([
        (size - margin - corner_size, margin),
        (size - margin, margin + corner_size),
        (size - margin, margin)
    ], fill=(67, 56, 202, 255))  # Darker indigo
    
    # Text lines (white)
    line_color = (255, 255, 255, 255)
    line_margin = margin + size // 8
    line_height = size // 12
    line_spacing = size // 10
    
    for i in range(4):
        y = line_margin + i * line_spacing
        width = (size - 2 * margin - size // 4) if i == 3 else (size - 2 * margin - size // 6)
        draw.rectangle([line_margin, y, line_margin + width, y + line_height // 3], fill=line_color)
    
    img.save('assets/preview-icon.png', 'PNG')

def create_download_icon(size=128):
    """Create download icon"""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Circle background
    circle_color = (16, 185, 129, 255)  # Green
    draw.ellipse([size // 6, size // 6, size * 5 // 6, size * 5 // 6], fill=circle_color)
    
    # Download arrow (white)
    arrow_color = (255, 255, 255, 255)
    center_x = size // 2
    arrow_top = size // 3
    arrow_bottom = size * 2 // 3
    arrow_width = size // 8
    
    # Arrow shaft
    draw.rectangle([center_x - size // 20, arrow_top, center_x + size // 20, arrow_bottom - size // 8], fill=arrow_color)
    
    # Arrow head
    draw.polygon([
        (center_x, arrow_bottom),
        (center_x - arrow_width, arrow_bottom - size // 8),
        (center_x + arrow_width, arrow_bottom - size // 8)
    ], fill=arrow_color)
    
    # Bottom line
    draw.rectangle([size // 3, arrow_bottom + size // 16, size * 2 // 3, arrow_bottom + size // 12], fill=arrow_color)
    
    img.save('assets/download-icon.png', 'PNG')

def create_settings_icon(size=128):
    """Create settings icon"""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Gear shape
    gear_color = (139, 92, 246, 255)  # Purple
    center = size // 2
    outer_radius = size // 3
    inner_radius = size // 5
    teeth = 8
    
    # Draw gear teeth
    for i in range(teeth):
        angle1 = 2 * math.pi * i / teeth
        angle2 = 2 * math.pi * (i + 0.4) / teeth
        angle3 = 2 * math.pi * (i + 0.6) / teeth
        angle4 = 2 * math.pi * (i + 1) / teeth
        
        points = [
            (center + inner_radius * math.cos(angle1), center + inner_radius * math.sin(angle1)),
            (center + outer_radius * math.cos(angle1), center + outer_radius * math.sin(angle1)),
            (center + outer_radius * math.cos(angle2), center + outer_radius * math.sin(angle2)),
            (center + (outer_radius + size // 12) * math.cos(angle2), center + (outer_radius + size // 12) * math.sin(angle2)),
            (center + (outer_radius + size // 12) * math.cos(angle3), center + (outer_radius + size // 12) * math.sin(angle3)),
            (center + outer_radius * math.cos(angle3), center + outer_radius * math.sin(angle3)),
            (center + outer_radius * math.cos(angle4), center + outer_radius * math.sin(angle4)),
            (center + inner_radius * math.cos(angle4), center + inner_radius * math.sin(angle4))
        ]
        draw.polygon(points, fill=gear_color)
    
    # Center circle
    center_radius = size // 8
    draw.ellipse([center - center_radius, center - center_radius, center + center_radius, center + center_radius], fill=(255, 255, 255, 255))
    
    img.save('assets/settings-icon.png', 'PNG')

def create_theme_icons():
    """Create theme preview icons"""
    themes = [
        ('light', (255, 255, 255), (0, 0, 0)),
        ('dark', (30, 30, 30), (255, 255, 255)),
        ('sepia', (243, 236, 220), (92, 80, 65))
    ]
    
    for name, bg_color, text_color in themes:
        size = 80
        img = Image.new('RGB', (size, size), bg_color)
        draw = ImageDraw.Draw(img)
        
        # Draw text lines
        margin = 10
        line_height = 4
        line_spacing = 12
        
        for i in range(4):
            y = margin + i * line_spacing
            width = size - 2 * margin - (5 if i == 3 else 0)
            draw.rectangle([margin, y, margin + width, y + line_height], fill=text_color)
        
        # Draw border
        draw.rectangle([0, 0, size - 1, size - 1], outline=(200, 200, 200), width=2)
        
        img.save(f'assets/theme-{name}.png', 'PNG')

def create_favicon():
    """Create favicon"""
    size = 32
    img = Image.new('RGBA', (size, size), (59, 130, 246, 255))
    draw = ImageDraw.Draw(img)
    
    # Simple M shape
    draw.polygon([
        (4, 8),
        (4, 28),
        (7, 28),
        (7, 12),
        (16, 16),
        (25, 12),
        (25, 28),
        (28, 28),
        (28, 8),
        (25, 8),
        (16, 12),
        (7, 8)
    ], fill=(255, 255, 255, 255))
    
    img.save('assets/favicon.ico', 'ICO')
    img.save('assets/favicon.png', 'PNG')

def create_background_patterns():
    """Create subtle background patterns"""
    size = 400
    
    # Grid pattern
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    grid_size = 20
    line_color = (59, 130, 246, 10)  # Very subtle blue
    
    for i in range(0, size, grid_size):
        draw.line([(i, 0), (i, size)], fill=line_color, width=1)
        draw.line([(0, i), (size, i)], fill=line_color, width=1)
    
    img.save('assets/grid-pattern.png', 'PNG')
    
    # Dots pattern
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    dot_spacing = 20
    dot_size = 2
    dot_color = (99, 102, 241, 15)  # Subtle indigo
    
    for x in range(0, size, dot_spacing):
        for y in range(0, size, dot_spacing):
            draw.ellipse([x - dot_size, y - dot_size, x + dot_size, y + dot_size], fill=dot_color)
    
    img.save('assets/dots-pattern.png', 'PNG')

# Generate all icons
print("Generating icons...")
create_logo()
print("✓ Logo created")
create_upload_icon()
print("✓ Upload icon created")
create_preview_icon()
print("✓ Preview icon created")
create_download_icon()
print("✓ Download icon created")
create_settings_icon()
print("✓ Settings icon created")
create_theme_icons()
print("✓ Theme icons created")
create_favicon()
print("✓ Favicon created")
create_background_patterns()
print("✓ Background patterns created")
print("\nAll icons generated successfully in the 'assets' folder!")

