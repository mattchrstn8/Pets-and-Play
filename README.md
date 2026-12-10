# Paws & Play

Unzip, then open index.html in a browser. No build step.
(Bootstrap and the fonts load from the internet.)

## Add your own dogs
1. Copy your files into img/ (example: img/biscuit.jpg, img/biscuit.gif).
2. In js/app.js, edit the DOGS list at the top:
   photo: "img/biscuit.jpg",   (card picture)
   media: "img/biscuit.gif",   (popup: .gif .jpg .png .webp .mp4 .webm)
3. Save and refresh.

Add a dog by copying one { ... } block. Remove a dog by deleting its block.

## Tips
- File names are case-sensitive once hosted: Biscuit.JPG is not biscuit.jpg.
- Avoid spaces in file names.
- Square photos work best on cards. The popup never crops.
- iPhone .HEIC photos should be converted to .jpg first.
- Keep GIFs small (under about 5 MB). MP4 is much lighter than GIF.
