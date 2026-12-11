import { Platform } from "obsidian";

/** Where the button goes inside the mobile top bar. */
export type ButtonPosition = "left" | "right";

export interface ButtonSettings {
	/** Whether the button is shown at all. */
	enabled: boolean;
	/** Far left, or far right of the top bar button group. */
	position: ButtonPosition;
	/** Lucide icon id, e.g. "calendar-days". */
	icon: string;
}

export const DEFAULT_ICON = "calendar-days";

export const DEFAULT_SETTINGS: ButtonSettings = {
	enabled: true,
	position: "left",
	icon: DEFAULT_ICON,
};

/** This button is only useful on mobile, where the top bar lives. */
export function isMobileUi(): boolean {
	return Platform.isMobileApp;
}
