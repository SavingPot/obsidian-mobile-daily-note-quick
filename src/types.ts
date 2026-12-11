import { Platform } from "obsidian";

/** Where the button goes inside the mobile top bar. */
export type ButtonPosition = "left" | "right";

export interface QuickSettings {
	/** Whether the top bar button is shown. */
	enabled: boolean;
	/** Open today's daily note once when Obsidian starts (mobile only). */
	openOnStartup: boolean;
	/** Far left, or far right of the top bar button group. */
	position: ButtonPosition;
	/** Lucide icon id, e.g. "calendar-days". */
	icon: string;
}

export const DEFAULT_ICON = "calendar-days";

export const DEFAULT_SETTINGS: QuickSettings = {
	enabled: true,
	openOnStartup: false,
	position: "left",
	icon: DEFAULT_ICON,
};

/** Both features are mobile only, where the top bar lives. */
export function isMobileUi(): boolean {
	return Platform.isMobileApp;
}
