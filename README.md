# Brew & Bean

Premium specialty coffee shop website. Frontend only: React, Tailwind CSS, Motion, and React Router. Application data is stored in the browser with LocalStorage.

## Scripts

```bash
npm install
npm run dev
npm run build
```

The dev server prints a local URL. Open it in a browser to view the site.

To open the responsive site on a phone connected to the same Wi-Fi:

1. Start one development server with `npm run dev`.
2. Find this computer's IPv4 address (`ipconfig` on Windows).
3. On the phone, open `http://<computer-ip>:5173` (for example, `http://192.168.1.20:5173`).
4. Allow the development server through Windows Firewall on a private network if prompted.

Only run one Vite server for this project at a time. If another terminal is already
running `npm run dev`, stop it with `Ctrl+C` before starting a second one. The Vite
server is for local development, not public hosting.
