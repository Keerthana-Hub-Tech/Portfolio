# Deployment Guide - Portfolio Website

## Quick Start (GitHub Pages)

### Option 1: Simple GitHub Pages (Recommended)

1. **Create a GitHub Repository**
   - Go to GitHub and create a new repository (e.g., `portfolio` or `keerthana-portfolio`)
   - Make it public (required for free GitHub Pages)

2. **Initialize Git and Push Code**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under **Source**, select:
     - Branch: `main` (or `master`)
     - Folder: `/ (root)`
   - Click **Save**
   - Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

4. **Future Updates**
   - Just push your changes:
   ```bash
   git add .
   git commit -m "Update portfolio"
   git push
   ```
   - GitHub Pages will automatically update (may take 1-2 minutes)

### Option 2: Using GitHub Actions (Automatic Deployment)

The `.github/workflows/deploy.yml` file is already set up. Just:

1. Push your code to GitHub (same as Option 1)
2. Go to repository **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. The workflow will automatically deploy on every push

## Alternative Deployment Options

### Netlify (Alternative)

1. Go to [netlify.com](https://netlify.com)
2. Sign up/login
3. Click **Add new site** → **Import an existing project**
4. Connect your GitHub repository
5. Build settings:
   - Build command: (leave empty)
   - Publish directory: `/` (root)
6. Click **Deploy site**

### Vercel (Alternative)

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click **Add New Project**
4. Import your GitHub repository
5. Framework Preset: **Other**
6. Root Directory: `./`
7. Click **Deploy**

## Custom Domain (Optional)

### GitHub Pages Custom Domain

1. In repository **Settings** → **Pages**
2. Add your custom domain
3. Update DNS records as instructed

### Netlify/Vercel Custom Domain

- Both platforms offer easy custom domain setup in their dashboards

## Troubleshooting

- **Site not updating?** Wait 1-2 minutes and hard refresh (Ctrl+F5)
- **404 Error?** Check that `index.html` is in the root directory
- **Styling broken?** Ensure all CSS/JS file paths are correct

## Need Help?

If you encounter any issues, check:
- GitHub Pages documentation: https://docs.github.com/en/pages
- Your repository settings → Pages section


