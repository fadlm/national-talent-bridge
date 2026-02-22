# GitHub Setup Guide for National Talent Bridge Initiative

This guide will help you push the National Talent Bridge Initiative website to your GitHub account and enable GitHub Pages hosting.

---

## Prerequisites

- **Git** installed on your computer: [Download Git](https://git-scm.com/downloads)
- **GitHub account**: [Sign up for free](https://github.com/signup)
- **Node.js** (optional, for local development): [Download Node.js](https://nodejs.org/)

---

## Quick Start (5 Minutes)

### Step 1: Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. **Repository name**: `national-talent-bridge` (or your preferred name)
3. **Description**: "National Talent Bridge Initiative - Proposal to Government of Rwanda"
4. **Visibility**: Public (required for GitHub Pages)
5. **Do NOT** check "Add a README file" (we already have one)
6. **Do NOT** check "Add .gitignore" (we already have one)
7. Click **"Create repository"**

### Step 2: Push Your Code to GitHub

Open a terminal/command prompt in the project folder and run these commands:

```bash
# Navigate to the project folder
cd /mnt/okcomputer/output/app

# Initialize git repository
git init

# Configure your name and email
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Add all files to git
git add .

# Create initial commit
git commit -m "Initial commit: National Talent Bridge Initiative website"

# Connect to your GitHub repository
# Replace YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/national-talent-bridge.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub (e.g., `github.com/YOUR_USERNAME/national-talent-bridge`)
2. Click the **Settings** tab (top of the page)
3. In the left sidebar, click **Pages**
4. Under **"Build and deployment"**:
   - **Source**: Select **"GitHub Actions"**
5. The deployment will start automatically

### Step 4: Wait for Deployment

- GitHub Actions will automatically build and deploy your website
- This takes 2-3 minutes
- Go to the **Actions** tab in your repository to see the progress
- Once complete, your website will be live!

### Step 5: View Your Live Website

Your website will be available at:
```
https://YOUR_USERNAME.github.io/national-talent-bridge
```

For example, if your GitHub username is `john`, your site will be:
```
https://john.github.io/national-talent-bridge
```

---

## Custom Domain (Optional)

To use a custom domain (e.g., `talentbridge.rw`):

### 1. Buy a Domain

Purchase from domain registrars like:
- [Namecheap](https://www.namecheap.com/) (~$10/year for .com)
- [GoDaddy](https://www.godaddy.com/)
- [Rwanda Internet Community](https://www.ricta.org.rw/) (for .rw domains)

### 2. Configure GitHub Pages for Custom Domain

1. Go to your repository → **Settings** → **Pages**
2. Under **"Custom domain"**, enter your domain (e.g., `www.talentbridge.rw`)
3. Check **"Enforce HTTPS"**
4. Save

### 3. Configure DNS with Your Domain Provider

Add these DNS records at your domain registrar:

**For apex domain (talentbridge.rw):**
- Type: A
- Name: @
- Value: 
  - 185.199.108.153
  - 185.199.109.153
  - 185.199.110.153
  - 185.199.111.153

**For www subdomain (www.talentbridge.rw):**
- Type: CNAME
- Name: www
- Value: YOUR_USERNAME.github.io

### 4. Add CNAME File to Repository

Create a file named `CNAME` in the `public/` folder with your domain:
```
www.talentbridge.rw
```

Commit and push:
```bash
git add public/CNAME
git commit -m "Add custom domain"
git push origin main
```

---

## Making Updates

Whenever you want to update your website:

```bash
# Make your changes to the files

# Add changes to git
git add .

# Commit with a descriptive message
git commit -m "Description of changes"

# Push to GitHub
git push origin main
```

GitHub Actions will automatically rebuild and redeploy your site!

---

## Troubleshooting

### Build Fails
- Check the **Actions** tab for error messages
- Make sure all dependencies are in `package.json`
- Ensure no TypeScript errors in the code

### Site Not Showing
- GitHub Pages can take a few minutes to propagate after first deployment
- Check that GitHub Actions completed successfully (green checkmark)
- Verify the repository is set to Public

### Images Not Loading
- Ensure images are in the `public/` folder
- Check that image paths in the code are correct
- Verify images were committed to git: `git status`

### Custom Domain Not Working
- DNS changes can take 24-48 hours to propagate
- Verify DNS records are correct
- Check GitHub Pages settings show "DNS check successful"

---

## Project Structure

```
national-talent-bridge/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment config
├── public/                      # Static assets (images, CNAME)
│   ├── hero-network.jpg
│   ├── bridge-illustration.jpg
│   └── ...
├── src/                         # React source code
│   ├── sections/               # Website sections
│   │   ├── Hero.tsx
│   │   ├── ExecutiveSummary.tsx
│   │   ├── Challenge.tsx
│   │   ├── Solution.tsx
│   │   ├── Benefits.tsx
│   │   ├── Roadmap.tsx
│   │   ├── AboutProponent.tsx
│   │   ├── CallToAction.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts              # Vite configuration
├── tailwind.config.js          # Tailwind CSS config
├── tsconfig.json               # TypeScript config
├── README.md                   # Project documentation
└── GITHUB_SETUP.md             # This file
```

---

## Need Help?

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Custom Domains with GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

---

## Contact

For questions about this project:

**Fadl Musa**  
📧 fmm1909@outlook.com  
📱 +250 787 398 769

---

© 2025 National Talent Bridge Initiative
