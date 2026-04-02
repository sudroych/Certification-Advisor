# 🚀 GitHub Deployment Guide

Follow these steps to deploy your Microsoft Certification Advisor webpage to GitHub Pages.

## Step 1: Create GitHub Repository

I've opened GitHub's "Create a new repository" page in your browser. Now:

1. **Repository name**: Enter `microsoft-certification-advisor` (or your preferred name)
2. **Description**: Enter `Step-by-step guide for Microsoft Azure Fundamentals (AZ-900) certification`
3. **Visibility**: Choose **Public** (required for free GitHub Pages)
4. **Initialize repository**: 
   - ❌ **DO NOT** check "Add a README file"
   - ❌ **DO NOT** add .gitignore
   - ❌ **DO NOT** choose a license
   (We already have these files locally)
5. Click **"Create repository"** button

## Step 2: Copy Your Repository URL

After creating the repository, GitHub will show you a page with setup instructions. You'll see a URL like:
```
https://github.com/YOUR-USERNAME/microsoft-certification-advisor.git
```

**Copy this URL** - you'll need it for the next step.

## Step 3: Connect Local Repository to GitHub

Once you have the repository URL, run these commands in your terminal:

### Option A: If you copied the HTTPS URL
```bash
git remote add origin https://github.com/YOUR-USERNAME/microsoft-certification-advisor.git
git branch -M main
git push -u origin main
```

### Option B: If you prefer SSH (requires SSH key setup)
```bash
git remote add origin git@github.com:YOUR-USERNAME/microsoft-certification-advisor.git
git branch -M main
git push -u origin main
```

**Replace `YOUR-USERNAME` with your actual GitHub username!**

## Step 4: Enable GitHub Pages

After pushing your code:

1. Go to your repository on GitHub
2. Click **"Settings"** tab (top right)
3. Scroll down and click **"Pages"** in the left sidebar
4. Under **"Source"**, select:
   - Branch: **main**
   - Folder: **/ (root)**
5. Click **"Save"**
6. Wait 1-2 minutes for deployment

## Step 5: Access Your Live Website

After deployment completes, GitHub will show you the URL:
```
https://YOUR-USERNAME.github.io/microsoft-certification-advisor/
```

🎉 **Your website is now live!**

---

## Quick Command Reference

After creating the GitHub repository, paste your repository URL below and run:

```bash
# Add remote repository (replace with your actual URL)
git remote add origin https://github.com/YOUR-USERNAME/microsoft-certification-advisor.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## Troubleshooting

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin YOUR-REPOSITORY-URL
```

### Error: "failed to push"
Make sure you:
- Created the repository as **Public**
- Did NOT initialize with README, .gitignore, or license
- Have the correct repository URL
- Are logged into GitHub

### GitHub Pages not working
- Ensure repository is **Public**
- Check that you selected **main** branch in Pages settings
- Wait 2-3 minutes after enabling Pages
- Clear browser cache and try again

---

## Next Steps After Deployment

1. ✅ Test your live website
2. ✅ Share the URL with colleagues
3. ✅ Update README with live URL
4. ✅ Consider adding more certifications
5. ✅ Set up custom domain (optional)

---

## Repository Settings Recommendations

### Branch Protection (Optional)
- Protect main branch
- Require pull request reviews
- Enable status checks

### About Section
Add these topics to help others find your project:
- `microsoft-certification`
- `azure`
- `az-900`
- `certification-guide`
- `study-guide`
- `azure-fundamentals`

---

**Need Help?**
- [GitHub Pages Documentation](https://docs.github.com/pages)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Support](https://support.github.com)