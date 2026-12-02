HOME BASE — how to host

Upload EVERYTHING in this folder (keep the folders as they are) to any static web host:
GitHub Pages, Cloudflare Pages, Vercel, Netlify, or a normal web server.
All links are relative, so it works at the top of a domain or inside a subfolder.

  index.html        report card cover + Home Base (click any grade to reveal it)
  surge/            SURGE: Battle Royale (full source; see surge/README.md)
  delvebound/       DELVEBOUND 3D
  ds/               DS Player (load your own .nds files)
  fonts/            DS Style font (CC0) with its readme + license
  shared/home.js    the "HOME" button shown inside the games

Notes
- It must be served by a web server. Opening index.html by double-clicking it will not run the DS Player
  or SURGE properly. To test on your computer: open a terminal in this folder and run
      python3 -m http.server 8000
  then visit http://localhost:8000
- /#home opens the Home Base directly, skipping the report card (the games' HOME button uses this).
- SURGE and DELVEBOUND load three.js (and SURGE also PeerJS for online play) from public CDNs,
  so players need an internet connection.
