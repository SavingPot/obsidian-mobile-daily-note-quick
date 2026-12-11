import { App, PluginSettingTab, Setting } from "obsidian";
import type DailyNoteQuickPlugin from "../main";
import type { ButtonPosition } from "./types";

export class DailyNoteQuickSettingTab extends PluginSettingTab {
	constructor(app: App, private readonly plugin: DailyNoteQuickPlugin) {
		super(app, plugin);
	}

	display(): void {
		const { containerEl } = this;
		const s = this.plugin.strings;
		containerEl.empty();

		new Setting(containerEl).setName(s.settingsTitle).setHeading();

		new Setting(containerEl)
			.setName(s.settingsEnabledName)
			.setDesc(s.settingsEnabledDesc)
			.addToggle((toggle) =>
				toggle.setValue(this.plugin.settings.enabled).onChange(async (value) => {
					this.plugin.settings.enabled = value;
					await this.plugin.saveSettings();
					this.plugin.refreshButton();
				})
			);

		new Setting(containerEl)
			.setName(s.settingsStartupName)
			.setDesc(s.settingsStartupDesc)
			.addToggle((toggle) =>
				toggle.setValue(this.plugin.settings.openOnStartup).onChange(async (value) => {
					this.plugin.settings.openOnStartup = value;
					await this.plugin.saveSettings();
				})
			);

		new Setting(containerEl)
			.setName(s.settingsPositionName)
			.setDesc(s.settingsPositionDesc)
			.addDropdown((dropdown) =>
				dropdown
					.addOption("left", s.positionLeft)
					.addOption("right", s.positionRight)
					.setValue(this.plugin.settings.position)
					.onChange(async (value) => {
						this.plugin.settings.position = value as ButtonPosition;
						await this.plugin.saveSettings();
						this.plugin.refreshButton();
					})
			);

		new Setting(containerEl)
			.setName(s.settingsIconName)
			.setDesc(s.settingsIconDesc)
			.addText((text) =>
				text
					.setPlaceholder("calendar-days")
					.setValue(this.plugin.settings.icon)
					.onChange(async (value) => {
						this.plugin.settings.icon = value.trim();
						await this.plugin.saveSettings();
						this.plugin.refreshButton();
					})
			);

		containerEl.createEl("p", { text: s.settingsDesktopHint, cls: "setting-item-description" });
	}
}
