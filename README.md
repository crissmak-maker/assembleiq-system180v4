# AssembleIQ System180 Manual v3

Manual-first mobile prototype based on System180 Assembly Manual pages 6–12.

## Run locally
npm install
npm run dev

## Deploy on Vercel
Upload this folder/zip as a Vite project. Build command: `npm run build`. Output directory: `dist`.

Key decisions implemented:
- Uses only cropped assets from the uploaded System180 PDF/manual for part images and diagrams.
- Inventory cards: image left, name centered, quantity right.
- Tap in Inventory confirms part; hold opens part details.
- No plus buttons.
- Confirmation uses subtle integrated check mark in the card corner.
- Tools Required appears at the end of Inventory.
- Assembly Rules based on manual pages 7–9.
- Bottom Corner Node split into micro-steps using the original page 10 diagram and original cropped elements for movement previews.
