import { moment } from "obsidian";

export type Lang = "zh" | "en";

export interface Strings {
	commandOpenToday: string;
	buttonTooltip: string;
	noticeCoreDisabled: string;
	settingsTitle: string;
	settingsEnabledName: string;
	settingsEnabledDesc: string;
	settingsStartupName: string;
	settingsStartupDesc: string;
	settingsPositionName: string;
	settingsPositionDesc: string;
	positionLeft: string;
	positionRight: string;
	settingsIconName: string;
	settingsIconDesc: string;
	settingsDesktopHint: string;
}

const zh: Strings = {
	commandOpenToday: "打开今日日记",
	buttonTooltip: "打开今日日记",
	noticeCoreDisabled:
		"未找到「日记」命令。请先在「设置 → 核心插件」里启用「日记」。",
	settingsTitle: "手机端今日日记快捷入口",
	settingsEnabledName: "显示顶栏按钮",
	settingsEnabledDesc:
		"在手机端顶栏显示「打开今日日记」按钮。关掉后这两个功能互不影响，仍然可以用启动时自动打开或命令。",
	settingsStartupName: "启动时自动打开今日日记",
	settingsStartupDesc:
		"每次打开 Obsidian（手机端）自动执行一次「打开今日日记」，会覆盖上次停留的标签页。",
	settingsPositionName: "按钮位置",
	settingsPositionDesc: "按钮放在顶栏按钮组的哪一侧。",
	positionLeft: "最左侧",
	positionRight: "最右侧",
	settingsIconName: "图标",
	settingsIconDesc:
		"Lucide 图标 ID，例如 calendar-days、calendar、notebook-pen。留空则使用 calendar-days。",
	settingsDesktopHint:
		"以上功能只在手机端（含平板）生效，桌面端由核心「日记」插件自带的日历图标负责。",
};

const en: Strings = {
	commandOpenToday: "Open today's daily note",
	buttonTooltip: "Open today's daily note",
	noticeCoreDisabled:
		'The "Daily notes" command was not found. Enable the core "Daily notes" plugin under Settings > Core plugins.',
	settingsTitle: "Mobile daily note quick action",
	settingsEnabledName: "Show the top bar button",
	settingsEnabledDesc:
		"Show an \"Open today's daily note\" button in the mobile top bar. Both features are independent, so the startup action and the command keep working when this is off.",
	settingsStartupName: "Open today's daily note on startup",
	settingsStartupDesc:
		"Runs \"Open today's daily note\" once every time Obsidian starts on mobile. It replaces the tab that would otherwise be restored.",
	settingsPositionName: "Button position",
	settingsPositionDesc: "Which side of the top bar button group the button goes to.",
	positionLeft: "Far left",
	positionRight: "Far right",
	settingsIconName: "Icon",
	settingsIconDesc:
		"Lucide icon id, e.g. calendar-days, calendar, notebook-pen. Leave empty to use calendar-days.",
	settingsDesktopHint:
		"Everything above only applies on mobile (phones and tablets); on desktop the core Daily notes plugin already provides a calendar icon.",
};

/**
 * Detects the UI language from Obsidian's locale (via the bundled moment
 * instance, which Obsidian sets from the app language). Falls back to English.
 */
export function detectLang(): Lang {
	const locale = (moment.locale() || "en").toLowerCase();
	return locale.startsWith("zh") ? "zh" : "en";
}

export function getStrings(): Strings {
	return detectLang() === "zh" ? zh : en;
}
