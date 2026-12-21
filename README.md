# Samwel Mmari | Developer portfolio

Static portfolio with HTML, CSS and JavaScript. No build step or server runtime is required on GitHub Pages.

## Publish

1. Create a public GitHub repository named YOUR-USERNAME.github.io, replacing YOUR-USERNAME with your current GitHub login. If it already hosts a site, back up that site before replacing any files.
2. Extract the ZIP and upload the contents including the tours directory. Keep index.html in the root. Commit on main. The empty .nojekyll file is optional for this project.
3. Under Settings > Pages choose Deploy from a branch, main and / (root). Save.
4. Use Visit site after deployment. Check the WhatsApp number, email and GitHub profile link before sharing.

Your GitHub profile README belongs in a separate repository named exactly like your username. For a project URL instead, use a repository called portfolio.

## Edit

- index.html contains the hero, contact details, project links, map and floating WhatsApp button.
- style.css controls colors, layout and animation.
- main.js contains the project archive, services and preview interactions.
- chef.html and tours/index.html are abbreviated project previews. Keep the tours folder structure intact.
- The map uses OpenStreetMap and Chef's Pride photos load from Unsplash. These require network access.

## Local preview

Open a terminal in the extracted folder and run:

    python3 -m http.server 8000 --bind 127.0.0.1

Visit http://127.0.0.1:8000/ in a browser. Use Ctrl+C to stop the server.
