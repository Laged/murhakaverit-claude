# Content Sync Scripts

Scripts to sync content from your Jubensha vault to the website content folder.

## Available Scripts

### Node.js Script (Recommended)
```bash
npm run sync
```

### Bash Script (Linux/Mac)
```bash
./scripts/sync-content.sh
```

### Sync and Start Development
```bash
npm run sync-and-dev
```

## What it does

1. **Cleans** the existing `content/` folder
2. **Copies** all `.md` files from `~/Jubensha/Pelit/NKL2068/1) Taustavaihe/`
3. **Reports** what files were synced

## Source Path

The scripts look for content in:
```
~/Jubensha/Pelit/NKL2068/1) Taustavaihe/
```

If your vault is in a different location, edit the path in:
- `scripts/sync-content.js` (Node.js version)
- `scripts/sync-content.sh` (Bash version)

## Usage Workflow

1. Update your content in Obsidian
2. Run `npm run sync` to update the website
3. Run `npm run dev` to see changes

Or use the combined command:
```bash
npm run sync-and-dev
```