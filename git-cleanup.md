# Git Repository Cleanup

## Problem:
Git is storing all versions of your images, making the repository 141MB instead of 71MB.

## Solution 1: Remove Large Files from Git History

### Step 1: Install git-filter-repo (if not installed)
```bash
pip install git-filter-repo
```

### Step 2: Remove large files from history
```bash
# Remove files larger than 1MB from entire Git history
git filter-repo --strip-blobs-bigger-than 1M

# Or remove specific large files
git filter-repo --path assets/Hero.mp4 --invert-paths
git filter-repo --path assets/hero.png --invert-paths
```

### Step 3: Force push (if using remote repository)
```bash
git push origin --force --all
```

## Solution 2: Use .gitignore for Large Files

Create/update .gitignore:
```
# Large media files
*.mp4
*.mov
*.avi
assets/hero.png
assets/Hero.mp4

# Large images (optional)
assets/**/*.png
```

## Solution 3: Use Git LFS for Large Files

```bash
# Install Git LFS
git lfs install

# Track large files
git lfs track "*.mp4"
git lfs track "*.png"
git lfs track "assets/Hero.mp4"

# Add and commit
git add .gitattributes
git commit -m "Add Git LFS tracking"
```

## Recommended Approach:

1. **Immediate**: Add large files to .gitignore
2. **Long-term**: Use Git LFS for media files
3. **Optional**: Clean history if repository size is critical

## File Size Breakdown:
- Hero.mp4: 19.09 MB (largest file)
- Various .webp images: 1-3 MB each
- Total website: ~71 MB
- Git history: ~70 MB additional