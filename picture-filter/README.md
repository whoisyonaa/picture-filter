# Picture Filter

**Keep your notes folders free of image clutter.** Picture Filter moves every new image in your Obsidian vault into one folder and keeps your links up to date. Paste, drop or sync a picture and it files itself away.

![Obsidian](https://img.shields.io/badge/Obsidian-1.4.10%2B-7C3AED?logo=obsidian&logoColor=white)
![Release](https://img.shields.io/github/v/release/YOUR_USERNAME/picture-filter)
![License](https://img.shields.io/badge/License-MIT-green)
![Mobile Ready](https://img.shields.io/badge/Mobile-Ready-blue)

## Features

- **Automatic moving:** handles pasted, dropped, imported and synced images.
- **Links stay intact:** moves go through Obsidian's file manager, so `![[image.png]]` and `![](image.png)` are updated.
- **No overwrites:** name clashes become `image 1.png`, `image 2.png`, and so on.
- **Out of sight:** optionally hide the target folder in the File Explorer.
- **Bulk cleanup:** run **Picture Filter: Move all existing images to target folder** from the Command Palette.
- **Desktop and mobile:** no Node.js APIs and no runtime dependencies.

## Supported Formats

`png` `jpg` `jpeg` `webp` `gif` `svg` `avif` `bmp` `ico` `tif` `tiff` `heic` `heif`

Matching is case-insensitive and the list is editable. Being moved does not mean Obsidian can preview a format.

## Configuration

| Setting | Default | Description |
| --- | --- | --- |
| Auto-filter enabled | On | Move new images automatically. |
| Target folder | `attachments` | Destination, created if missing. Not the vault root or a dot-folder. |
| Hide target folder in File Explorer | Off | Hides the folder from the file tree only. |
| Excluded folders | Empty | Folders to leave alone, one per line or comma-separated. |
| Allowed extensions | All of the above | Comma-separated list. |

## Good to Know

- Turn on **Settings → Files and links → Automatically update internal links**. Otherwise Obsidian asks before updating links.
- Bulk moving cannot be undone in one step. Back up your vault first.
- If you sync between devices, use the same settings everywhere. A note that arrives after its image was renamed (`image 1.png`) may still point to the old name.

## Installation

### BRAT

1. Install and enable **BRAT** from Community Plugins.
2. Choose **Add beta plugin** and enter `YOUR_USERNAME/picture-filter`.
3. Enable **Picture Filter**.

### Manual

1. Download `main.js`, `manifest.json` and `styles.css` from the latest [release](https://github.com/YOUR_USERNAME/picture-filter/releases).
2. Copy them to `<vault>/.obsidian/plugins/picture-filter/`.
3. Reload Obsidian and enable the plugin under **Community plugins**.

### Build from Source

```bash
npm i && npm run build
```

## License

[MIT](LICENSE)
