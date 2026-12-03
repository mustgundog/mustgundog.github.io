# Personal website — Mustafa Gündoğan

This static website is prepared for GitHub Pages. The homepage is `index.html`, with styling in `site.css`. Quantum Link Lab is the original, unchanged package under `simulator/`.

## Publish

1. Sign in to GitHub and create a public repository named `mustgundog.github.io` (replace `mustgundog` with your actual GitHub login if different).
2. Extract the website ZIP, then upload **the contents** of the extracted folder to the repository's `main` branch, preserving the `simulator/` directory. Do not upload the ZIP itself. Make sure `.nojekyll` is at the repository root (create it manually in GitHub if your operating system hides it).
3. Open repository **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then choose `main` and `/(root)` and save.
4. Open `https://mustgundog.github.io/` once deployment succeeds. The simulator is at `/simulator/`.

## Preview locally

From the extracted website root, run:

```sh
python -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/`. The simulator needs HTTP to load its JavaScript modules and WebAssembly; double-clicking its HTML may not work.

## Before publishing

Review the biography and links in `index.html`. The simulator source, reference fixtures, image attribution and compiled WebAssembly are included exactly as supplied. No software license was included in the original ZIP; choose one only after verifying ownership and any collaborator or institutional permissions. Confirm that the reference data may be made public. GitHub Pages content is public. See `simulator/README.md` for model details and validation.
