---
description: How to push your code to GitHub
---

# How to Push Your Code to GitHub

> [!IMPORTANT]
> **Git is not installed on your system.** You must install it before proceeding.

## Step 0: Install Git
1. Download Git from [git-scm.com](https://git-scm.com/download/win).
2. Run the installer and follow the prompts (default settings are fine).
3. **Restart your terminal** (or VS Code) after installation.

## Step 1: Initialize Local Repository
Once Git is installed, run these commands in your terminal:

```bash
git init
git add .
git commit -m "Initial commit"
```

## Step 2: Create a Repository on GitHub
1. Go to [GitHub.com/new](https://github.com/new).
2. Enter a repository name (e.g., `tic-tac-toe-premium`).
3. **Important**: Do NOT check "Initialize this repository with a README/gitignore/license". Keep it empty.
4. Click **Create repository**.

## Step 2: Connect and Push
Copy the commands shown on GitHub under "…or push an existing repository from the command line" and run them in your terminal. They will look like this:

```bash
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

> [!TIP]
> Replace `YOUR_USERNAME` and `REPO_NAME` with your actual GitHub username and the repository name you just created.
