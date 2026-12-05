# Prem's Birthday Website

## Publish with GitHub Pages

1. Create an empty **public** GitHub repository.
2. From this folder, run these commands in PowerShell, replacing the URL with your repository's HTTPS URL:

   ```powershell
   git init -b main
   git add .gitignore README.md index.html script.js style.css .github
   git commit -m "Publish birthday website"
   git remote add origin https://github.com/YOUR-NAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
4. Open **Actions** and wait for **Deploy birthday website** to finish successfully.

The site URL will be `https://YOUR-NAME.github.io/YOUR-REPOSITORY/`. Future pushes to `main` deploy updates automatically.

The website is public. Its password check runs in the browser and is not suitable for protecting private content.
