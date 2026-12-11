import { Plugin } from "obsidian";
import { QuickSettings, DEFAULT_SETTINGS, isMobileUi } from "./src/types";
import { Strings, getStrings } from "./src/i18n";
import { MobileNavbarButton } from "./src/navbar";
import { maybeOpenOnStartup, openTodayDailyNote } from "./src/dailyNote";
import { DailyNoteQuickSettingTab } from "./src/settings";

export default class DailyNoteQuickPlugin extends Plugin {
	settings: QuickSettings = { ...DEFAULT_SETTINGS };
	strings: Strings = getStrings();

	private navbarButton!: MobileNavbarButton;

	async onload(): Promise<void> {
		await this.loadSettings();

		this.navbarButton = new MobileNavbarButton(
			this.app,
			() => this.settings,
			() => this.strings
		);

		// Also available as a command, so it can be bound to a hotkey or added
		// to the mobile formatting toolbar.
		this.addCommand({
			id: "open-today",
			name: this.strings.commandOpenToday,
			callback: () => openTodayDailyNote(this.app, this.strings),
		});

		this.addSettingTab(new DailyNoteQuickSettingTab(this.app, this));

		// The mobile top bar only exists once the workspace has been built, and
		// the startup action has to run after Obsidian restored its layout.
		this.app.workspace.onLayoutReady(() => {
			this.navbarButton.start();
			if (isMobileUi()) maybeOpenOnStartup(this.app, this.settings, this.strings);
		});
	}

	onunload(): void {
		this.navbarButton.stop();
	}

	/** Re-injects the button after a settings change. */
	refreshButton(): void {
		this.navbarButton.refresh();
	}

	async loadSettings(): Promise<void> {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}
}
