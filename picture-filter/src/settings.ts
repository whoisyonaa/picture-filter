import { AbstractInputSuggest, App, PluginSettingTab, Setting, TFolder, normalizePath } from "obsidian";
import type PictureFilterPlugin from "./main";

export interface PictureFilterSettings {
  enabled: boolean;
  targetFolder: string;
  hideTargetFolder: boolean;
  excludedFolders: string;
  extensions: string;
}

export const DEFAULT_SETTINGS: PictureFilterSettings = {
  enabled: true,
  targetFolder: "attachments",
  hideTargetFolder: false,
  excludedFolders: "",
  extensions: "png, jpg, jpeg, webp, gif, svg, avif, bmp, ico, tif, tiff, heic, heif",
};

/**
 * Returns a clean vault-relative folder path, or "" if the value cannot be used:
 * empty, the vault root, or containing a segment that starts with a dot
 * (Obsidian does not index such folders, so links to moved files would break).
 */
export function cleanFolderPath(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  const path = normalizePath(trimmed);
  if (path === "/" || path.split("/").some((part) => part.startsWith("."))) return "";
  return path;
}

class FolderSuggest extends AbstractInputSuggest<TFolder> {
  constructor(
    app: App,
    private readonly inputEl: HTMLInputElement,
    private readonly onPick: (path: string) => void,
  ) {
    super(app, inputEl);
  }

  protected getSuggestions(query: string): TFolder[] {
    const needle = query.toLowerCase();
    return this.app.vault
      .getAllLoadedFiles()
      .filter(
        (file): file is TFolder =>
          file instanceof TFolder && !file.isRoot() && file.path.toLowerCase().includes(needle),
      )
      .sort((a, b) => a.path.localeCompare(b.path));
  }

  renderSuggestion(folder: TFolder, el: HTMLElement): void {
    el.setText(folder.path);
  }

  selectSuggestion(folder: TFolder): void {
    this.inputEl.value = folder.path;
    this.onPick(folder.path);
    this.close();
  }
}

export class PictureFilterSettingTab extends PluginSettingTab {
  constructor(
    app: App,
    private readonly plugin: PictureFilterPlugin,
  ) {
    super(app, plugin);
  }

  display(): void {
    const { containerEl, plugin } = this;
    containerEl.empty();

    new Setting(containerEl)
      .setName("Auto-filter enabled")
      .setDesc("Move new images to the target folder automatically.")
      .addToggle((toggle) =>
        toggle.setValue(plugin.settings.enabled).onChange(async (value) => {
          plugin.settings.enabled = value;
          await plugin.saveSettings();
        }),
      );

    new Setting(containerEl)
      .setName("Target folder")
      .setDesc("Created if missing. The vault root and dot-folders are not allowed.")
      .addText((text) => {
        const save = async (value: string) => {
          plugin.settings.targetFolder = value;
          await plugin.saveSettings();
        };
        text.setPlaceholder("attachments").setValue(plugin.settings.targetFolder).onChange(save);
        new FolderSuggest(this.app, text.inputEl, (path) => void save(path));
      });

    new Setting(containerEl)
      .setName("Hide target folder in File Explorer")
      .setDesc("Only hides it from the file tree. Files, links and search keep working.")
      .addToggle((toggle) =>
        toggle.setValue(plugin.settings.hideTargetFolder).onChange(async (value) => {
          plugin.settings.hideTargetFolder = value;
          await plugin.saveSettings();
        }),
      );

    new Setting(containerEl)
      .setName("Excluded folders")
      .setDesc("Images in these folders are left alone. One per line or comma-separated.")
      .addTextArea((area) =>
        area
          .setPlaceholder("Templates\nProjects/Assets")
          .setValue(plugin.settings.excludedFolders)
          .onChange(async (value) => {
            plugin.settings.excludedFolders = value;
            await plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName("Allowed extensions")
      .setDesc("Comma-separated, case-insensitive.")
      .addTextArea((area) =>
        area.setValue(plugin.settings.extensions).onChange(async (value) => {
          plugin.settings.extensions = value;
          await plugin.saveSettings();
        }),
      );
  }
}
