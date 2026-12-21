# Adidas

## Run locally

Open the folder containing package.json in VS Code. With Node.js 20.19+ or 22.12+ installed, open Terminal > New Terminal and run the following commands.

~~~sh
npm ci
npm run dev -- --port 5173
~~~

Open http://localhost:5173 or the Local URL printed by Vite if the port is busy. Saved edits appear automatically. Press Ctrl+C to stop the server.

Run npm ci on a fresh checkout or after the lockfile changes. For later sessions, only the dev command is needed.

## Check the site

Select different shoe thumbnails and confirm the main image changes. Check the product cards and footer at phone and desktop widths.

## Test the production build

~~~sh
npm run build
npm run preview
~~~

Open the preview URL printed in the terminal. Vite writes the static files to dist/. Run the build again after changing the source.
