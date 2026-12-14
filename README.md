# Iftekher Mahmud

Use Node 22.12+ and npm. From this folder run npm ci and npm run dev.
Run npm run build for strict TypeScript checks and a fresh dist folder.
Use npm run preview for local production testing. Deploy dist to a static host such as Netlify. Serve it over HTTP.

Edit src/data.ts for roles, credentials, gallery entries and contact links. The page sections and headline metrics live in src/main.tsx. Gallery and credential controls own their local state. Theme and shared utilities live in src/style.css. Static documents and photos go in public. Use asset() for paths relative to the deployment directory.

Before publishing, confirm the spelling, email, CV figures and public credential details with the owner. The supply chain certificate is historical. Employment letters are deliberately excluded.

For optional regression checks install Python Playwright and Chromium with pip install playwright and python -m playwright install chromium. Start npm run preview on port 4173 and run python check.py in another terminal.
