# How to Deploy to Vercel with Her Name in the URL

## Quick 2-Minute Setup

### Step 1: Create GitHub Account
1. Go to https://github.com
2. Sign up (use any email)
3. Verify email

### Step 2: Create Repository
1. Click the "+" → "New repository"
2. Repository name: `my-love` (NOT `love-website`)
3. Public ✓
4. "Add a README" ✓
5. Click "Create repository"

### Step 3: Get Her GitHub Username
- Her username will become: `https://herusername.github.io/my-love/`

### Step 4: Upload Files
In your new `my-love` repo, click "Add file" → "Upload files"

**Upload these (from d:/love-website/):**
```
package.json
vite.config.js
index.html
src/ (folder)
public/ (folder - contains photos)
```

### Step 5: Deploy on Vercel
1. Go to https://vercel.com/new
2. Click "Import Project"
3. Select your `my-love` GitHub repo
4. Vercel auto-deploys!
5. You get URL: `https://my-love.vercel.app` (or `https://hername.vercel.app`)

### Step 6: Custom Domain (Her Name)
1. In Vercel dashboard → your project → "Settings" → "Domains"
2. Add domain: `hername.vercel.app` or use the one Vercel generates

---

## For Her Phone Access

**She opens:** `https://my-love.vercel.app` (or her custom URL)

1. Sees lockpad → enters PIN `1205`
2. Full website appears with:
   - 🌸 Flowers floating
   - 🧸 Interactive teddy bear
   - 🎵 Hindi songs with colored disc
   - ⏰ Mystery visit date counter
   - 📖 Photo timeline
   - 💌 Open when letters
   - 🫙 Why I love you jar (100 reasons!)

---

## Pro Tip
If you want HER USERNAME in the link:
- Create repo: `herusername/love-website`
- URL becomes: `https://herusername.github.io/love-website/`

**Vercel always works better** - faster, prettier URLs, automatic HTTPS.