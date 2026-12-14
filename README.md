# MOD-PROXY-VIP — GitHub Pages edition

GitHub Pages serves static files only. This version provides a Neon frontend and a public read-only JSON catalogue. It cannot run PHP, SQLite, server-side sessions, secure registration/login, private uploads, protected API keys, VIP checks, Admin operations, or a proxy relay. Account/Admin/VIP sections are explanatory placeholders, not functional authentication.

## Deploy
1. Create repository `MOD-PROXY-VIP` and upload all files at the repository root.
2. Commit to branch `main`.
3. Open **Settings → Pages** and choose **GitHub Actions** under Build and deployment.
4. Open **Actions** and wait for the deployment workflow.
5. Find the published URL in Settings → Pages or the workflow deployment environment.

Edit `data/proxies.json` to update the public catalogue. Never publish credentials, private keys, or restricted endpoints. Any file placed in the public repository is downloadable by everyone.

For real accounts, Admin, VIP, private file downloads and protected APIs, connect this frontend to a separate backend service or PHP/VPS hosting.
