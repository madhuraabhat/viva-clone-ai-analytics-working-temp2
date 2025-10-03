# 🔒 Git Secret Detected - How to Fix

## The Problem

GitHub detected your Azure OpenAI API key in the git commit history and blocked the push for security reasons.

**Detected in commit:** `2558738d690a13bf70a370e7909890fe8265002a`  
**File:** `AZURE_404_FIX.md:77`

## ⚠️ IMPORTANT: Rotate Your API Key

Since your API key was committed to git (even temporarily), you should **rotate it immediately**:

### How to Rotate Your Azure OpenAI API Key

1. Go to [Azure Portal](https://portal.azure.com)
2. Navigate to your Azure OpenAI resource: `madhuraabhat-my-first-p-resource`
3. Click **"Keys and Endpoint"** in the left sidebar
4. Click **"Regenerate Key 1"** or **"Regenerate Key 2"**
5. Copy the new key
6. Update your `.env.local` file with the new key

```env
# Update this line in .env.local
AZURE_OPENAI_API_KEY=your-new-key-here
```

## Solutions to Fix Git History

You have two options:

### Option 1: Quick Fix - Allow the Secret (Temporary)

GitHub provided a link to temporarily allow this push:
```
https://github.com/madhuraabhat/viva-clone-ai-analytics-working-temp2/security/secret-scanning/unblock-secret/33ZHvOw0r1Bbch6nUTS1h5kJYpy
```

**Steps:**
1. Visit the URL above
2. Click "Allow" to bypass the block
3. Run `git push origin main` again

**⚠️ WARNING:** This doesn't remove the key from history. **Rotate your key first!**

### Option 2: Rewrite Git History (Recommended)

This completely removes the secret from git history.

#### Step 1: Rewrite the last commit (if it's the most recent)

```powershell
# Amend the last commit (removes it from history)
git commit --amend --no-edit

# Force push to replace the commit
git push origin main --force
```

#### Step 2: If the secret is in older commits

```powershell
# Use git filter-repo (recommended) or BFG Repo-Cleaner
# First, install git-filter-repo
pip install git-filter-repo

# Remove the file from all history
git filter-repo --invert-paths --path AZURE_404_FIX.md

# Or use BFG Repo-Cleaner to remove specific text patterns
# Download from: https://rtyley.github.io/bfg-repo-cleaner/

# Force push
git push origin main --force
```

### Option 3: Simplest - Create Clean Commit

If this is a new repository with minimal history:

```powershell
# 1. Create a new branch from scratch
git checkout --orphan clean-main

# 2. Add all current files (without history)
git add .

# 3. Make sure .env.local is NOT included
git reset .env.local

# 4. Create a fresh commit
git commit -m "Initial commit - AI chatbot implementation"

# 5. Delete the old main branch and rename
git branch -D main
git branch -m main

# 6. Force push the clean history
git push origin main --force
```

## Verify .gitignore is Working

Make sure `.env.local` is properly ignored:

```powershell
# Check if .env.local is ignored
git check-ignore .env.local

# Should output: .env.local
```

If it's not ignored, add it:

```powershell
echo ".env.local" >> .gitignore
git add .gitignore
git commit -m "Ensure .env.local is ignored"
```

## Check What's Staged

Before committing, always check what you're about to commit:

```powershell
# See what files are staged
git status

# See actual content being committed
git diff --cached

# If you see .env.local or secrets, unstage them:
git reset .env.local
git reset AZURE_404_FIX.md
```

## Prevention for Future

### 1. Use git-secrets

Install git-secrets to prevent committing secrets:

```powershell
# Install git-secrets (requires Git for Windows)
git secrets --install
git secrets --register-aws
```

### 2. Pre-commit Hook

Create `.git/hooks/pre-commit`:

```bash
#!/bin/bash
# Check for common secret patterns
if git diff --cached | grep -E "(AZURE_OPENAI_API_KEY=|api-key:.*[A-Za-z0-9]{32,})"; then
    echo "⚠️  Potential secret detected! Commit blocked."
    exit 1
fi
```

### 3. Always Review Before Push

```powershell
# Review what you're about to push
git log origin/main..main --patch
```

## Recommended Action Plan

**Do this NOW:**

1. ✅ **Rotate your Azure OpenAI API key** (Most Important!)
   - Azure Portal → Your Resource → Keys → Regenerate
   - Update `.env.local` with new key

2. ✅ **Clean git history** (Choose one option above)
   - Simplest: Option 3 (orphan branch)
   - Best: Option 2 (filter-repo)

3. ✅ **Verify .env.local is ignored**
   ```powershell
   git check-ignore .env.local
   ```

4. ✅ **Push clean history**
   ```powershell
   git push origin main --force
   ```

## After Fixing

Once you've cleaned the history and rotated the key:

```powershell
# Verify no secrets in current commit
git log --patch -1 | grep -i "key"

# Should show nothing or only references to process.env

# Push again
git push origin main
```

## Need Help?

If you're stuck:

1. **Quick solution:** Use Option 1 (allow the secret), but **rotate your key first!**
2. **Clean solution:** Use Option 3 (orphan branch) for a fresh start
3. **Contact support:** GitHub support can help if needed

---

## Summary

🔴 **CRITICAL:** Rotate your Azure OpenAI API key immediately  
🟡 **REQUIRED:** Clean git history or allow the secret  
🟢 **OPTIONAL:** Set up prevention tools for future  

The key was exposed in git history. Even though it's removed from the current file, git remembers all history. That's why you must rotate the key.

---

**Quick Commands:**

```powershell
# 1. Create clean branch
git checkout --orphan clean-main
git add .
git reset .env.local
git commit -m "AI chatbot implementation"
git branch -D main
git branch -m main

# 2. Force push
git push origin main --force

# 3. Update Azure key in .env.local
# Then test your app
npm run dev
```

Good luck! 🚀
