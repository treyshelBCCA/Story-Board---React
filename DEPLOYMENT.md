# Deployment Instructions

## Deploy to GitHub Pages

### One-Time Setup

1. **Create a GitHub repository**
   - Go to https://github.com/new
   - Name it: `task-board-app`
   - Make it public so students can access it
   - Don't initialize with README (we already have files)

2. **Connect your local repo to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/task-board-app.git
   ```
   Replace `YOUR_USERNAME` with your GitHub username.

3. **Update the homepage in package.json** (if different username)
   - Open `package.json`
   - Change `"homepage": "https://YOUR_USERNAME.github.io/task-board-app"`

### Deploy Steps

Every time you want to deploy updates:

```bash
# 1. Add all files
git add .

# 2. Commit changes
git commit -m "Deploy task board app"

# 3. Push to GitHub
git push -u origin master

# 4. Deploy to GitHub Pages
npm run deploy
```

### After First Deployment

1. Go to your GitHub repository
2. Click **Settings** → **Pages**
3. Verify "Source" is set to "gh-pages" branch
4. Your app will be live at: `https://YOUR_USERNAME.github.io/task-board-app`

### Share with Students

Send your students the URL:
```
https://YOUR_USERNAME.github.io/task-board-app
```

They can:
- Create accounts
- Create boards
- Add tasks
- Collaborate on shared boards (if admin adds them)

### Important Notes

- **Admin Account**: Create an account with username "admin" to get admin privileges
- **Team ID**: The app uses Team ID 4 in the Heroku database
- **All students share the same database**, so they can see each other's boards if added as members

### Updating the App

When you make changes:
```bash
git add .
git commit -m "Description of changes"
git push origin master
npm run deploy
```

The GitHub Pages site will update in 1-2 minutes.

### Troubleshooting

**If the page shows blank:**
- Check browser console for errors
- Verify the homepage URL in package.json matches your GitHub username
- Make sure you ran `npm run deploy`

**If students can't access:**
- Repository must be **public**
- GitHub Pages must be enabled in repo settings
- URL format: `https://USERNAME.github.io/REPO-NAME`
