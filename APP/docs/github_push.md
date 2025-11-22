# How to create a GitHub repo and push this project automatically

### Option A — using curl + Personal Access Token (PAT)
1. Create a GitHub personal access token with `repo` scope.
2. Run these commands (replace placeholders):
```bash
# set vars
GHTOKEN="ghp_xxx"   # your PAT
REPO_NAME="bible-duo-expo"
DESCRIPTION="Bible Duo — Duolingo-style Bible learning app"
# create repo
curl -H "Authorization: token $GHTOKEN" https://api.github.com/user/repos -d "{"name":"$REPO_NAME","description":"$DESCRIPTION","private":false}"
# initialize git, add, commit, push
git init
git add .
git commit -m "Initial commit - Bible Duo Expo upgraded"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/$REPO_NAME.git
# use PAT for push
git push https://YOUR_GITHUB_USERNAME:$GHTOKEN@github.com/YOUR_GITHUB_USERNAME/$REPO_NAME.git --all
```

### Option B — manual (recommended if you prefer GUI)
1. Create a new repo on github.com.
2. Follow the web instructions to push your local project to the new remote.
