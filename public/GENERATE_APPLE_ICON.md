# Generate Apple Touch Icon

Untuk membuat `apple-touch-icon.png`, Anda perlu:

1. Buka `favicon.svg` di browser atau editor SVG
2. Export/convert ke PNG dengan ukuran 180x180 pixels
3. Simpan sebagai `apple-touch-icon.png` di folder `public/`

## Tools yang bisa digunakan:
- https://realfavicongenerator.net/ (recommended)
- https://www.favicon-generator.org/
- Figma/Adobe Illustrator (export SVG to PNG)
- ImageMagick: `convert -background none -resize 180x180 favicon.svg apple-touch-icon.png`

## Atau gunakan online converter:
1. Upload `favicon.svg` ke https://cloudconvert.com/svg-to-png
2. Set dimensions ke 180x180
3. Download dan rename ke `apple-touch-icon.png`
