// Minimal stand-in for the "obsidian" module, so the DOM logic can run under
// jsdom in plain Node.

export class App {}
export class Plugin {}
export class PluginSettingTab {}
export class Setting {}
export class TFile {}

export const Platform = { isMobileApp: true, isMobile: true };

export const notices: string[] = [];

export class Notice {
	constructor(message: string) {
		notices.push(message);
	}
}

export function setIcon(el: HTMLElement, icon: string): void {
	el.setAttribute("data-icon", icon);
}

export const moment = {
	locale: () => "zh-cn",
};
