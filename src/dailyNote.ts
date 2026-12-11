// Daily-note entry point.
//
// Nothing is reimplemented here: the button just runs the core "Daily notes"
// plugin's own command, which is the same code path its ribbon icon uses. That
// keeps folder / date format / template settings in sync automatically.

import { App, Notice } from "obsidian";
import type { Strings } from "./i18n";

/** Command id registered by the core "Daily notes" plugin. */
export const DAILY_NOTES_COMMAND = "daily-notes";

/** The command registry is available at runtime but missing from the API types. */
interface CommandsApi {
	executeCommandById(commandId: string): boolean;
}

/**
 * Opens today's daily note, creating it when it does not exist yet.
 * Shows a notice when the core plugin is disabled and the command is missing.
 */
export function openTodayDailyNote(app: App, strings: Strings): void {
	const commands = (app as App & { commands?: CommandsApi }).commands;
	if (!commands?.executeCommandById) return;
	const executed = commands.executeCommandById(DAILY_NOTES_COMMAND);
	if (!executed) new Notice(strings.noticeCoreDisabled);
}
