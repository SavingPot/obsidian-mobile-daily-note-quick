// jsdom setup + the few Obsidian DOM helpers the plugin uses.
// Imported first so the globals exist before any plugin module runs.

import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><html><body></body></html>");
const win = dom.window as unknown as Window & typeof globalThis;

Object.assign(globalThis as Record<string, unknown>, {
	document: win.document,
	window: win,
	MutationObserver: win.MutationObserver,
	HTMLElement: win.HTMLElement,
	Element: win.Element,
	Event: win.Event,
	MouseEvent: win.MouseEvent,
	Node: win.Node,
});

type DomOptions = { cls?: string; text?: string };

declare global {
	interface HTMLElement {
		createSpan(options?: DomOptions): HTMLElement;
		createDiv(options?: DomOptions): HTMLElement;
		detach(): void;
	}
}

const proto = win.HTMLElement.prototype as unknown as Record<string, unknown> & {
	createEl?: unknown;
};

proto.createEl = function (this: HTMLElement, tag: string, options?: DomOptions) {
	const el = win.document.createElement(tag);
	if (options?.cls) el.className = options.cls;
	if (options?.text) el.textContent = options.text;
	this.appendChild(el);
	return el;
};

proto.createSpan = function (this: HTMLElement, options?: DomOptions) {
	return (this as unknown as { createEl: (t: string, o?: DomOptions) => HTMLElement }).createEl(
		"span",
		options
	);
};

proto.createDiv = function (this: HTMLElement, options?: DomOptions) {
	return (this as unknown as { createEl: (t: string, o?: DomOptions) => HTMLElement }).createEl(
		"div",
		options
	);
};

proto.detach = function (this: HTMLElement) {
	this.remove();
};
