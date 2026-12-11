// The mobile top bar ("mobile navbar") is built by Obsidian itself and has no
// plugin API for extra actions, so the button is injected into its action list
// and re-injected whenever the bar is rebuilt.

import { App, setIcon } from "obsidian";
import { ButtonSettings, DEFAULT_ICON, isMobileUi } from "./types";
import type { Strings } from "./i18n";
import { openTodayDailyNote } from "./dailyNote";

const BUTTON_CLASS = "mobile-daily-note-action";
const ACTIONS_CLASS = "mobile-navbar-actions";

/**
 * Keeps a "open today's daily note" button inside the mobile top bar.
 */
export class MobileNavbarButton {
	private buttonEl: HTMLElement | null = null;
	private appContainerEl: HTMLElement | null = null;
	private navBarEl: HTMLElement | null = null;
	private observer: MutationObserver | null = null;

	constructor(
		private readonly app: App,
		private readonly getSettings: () => ButtonSettings,
		private readonly getStrings: () => Strings
	) {}

	/** Starts injecting the button. Does nothing outside the mobile app. */
	start(): void {
		if (!isMobileUi()) return;
		this.observer = new MutationObserver(() => this.ensure());
		this.observe();
		this.ensure();
	}

	/** Removes the button and stops watching the UI. */
	stop(): void {
		this.observer?.disconnect();
		this.observer = null;
		this.buttonEl?.detach();
		this.buttonEl = null;
		this.appContainerEl = null;
		this.navBarEl = null;
	}

	/** Re-applies the current settings (position, icon, visibility). */
	refresh(): void {
		if (!isMobileUi()) return;
		this.buttonEl?.detach();
		this.buttonEl = null;
		this.ensure();
	}

	private observe(): void {
		const appContainer = this.getAppContainer();
		if (appContainer && appContainer !== this.appContainerEl) {
			this.observer?.disconnect();
			this.appContainerEl = appContainer;
			this.observer?.observe(appContainer, { childList: true });
		}

		// The action list can be rebuilt without the bar itself being replaced.
		const navBar = this.getNavBar();
		if (navBar && navBar !== this.navBarEl) {
			this.observer?.observe(navBar, { childList: true, subtree: true });
			this.navBarEl = navBar;
		}
	}

	private ensure(): void {
		const settings = this.getSettings();
		if (!settings.enabled) {
			this.buttonEl?.detach();
			this.buttonEl = null;
			return;
		}

		this.observe();

		const actions = this.getActionsEl();
		if (!actions) return;
		if (this.buttonEl && this.buttonEl.parentElement === actions) return;

		this.buttonEl?.detach();
		this.buttonEl = this.createButton(settings);
		if (settings.position === "right") actions.appendChild(this.buttonEl);
		else actions.prepend(this.buttonEl);
	}

	private createButton(settings: ButtonSettings): HTMLElement {
		const strings = this.getStrings();
		const wrapper = document.createElement("div");
		wrapper.className = `mobile-navbar-action ${BUTTON_CLASS} tappable`;
		wrapper.setAttribute("aria-label", strings.buttonTooltip);
		wrapper.setAttribute("data-tooltip-position", "bottom");

		const iconEl = wrapper.createSpan({ cls: "clickable-icon" });
		setIcon(iconEl, settings.icon.trim() || DEFAULT_ICON);

		const activate = (event: Event) => {
			event.preventDefault();
			event.stopPropagation();
			openTodayDailyNote(this.app, this.getStrings());
		};
		wrapper.addEventListener("click", activate);
		wrapper.addEventListener("contextmenu", activate);

		return wrapper;
	}

	private getActionsEl(): HTMLElement | null {
		const navBar = this.getNavBar();
		if (!navBar) return null;
		return navBar.querySelector<HTMLElement>(`.${ACTIONS_CLASS}`);
	}

	/**
	 * The bar is exposed as `app.mobileNavBar` at runtime; the DOM lookup is a
	 * fallback in case that property changes.
	 */
	private getNavBar(): HTMLElement | null {
		const internal = this.app as App & {
			mobileNavBar?: { containerEl?: HTMLElement };
		};
		const fromApp = internal.mobileNavBar?.containerEl;
		if (fromApp) return fromApp;
		return document.querySelector<HTMLElement>(".mobile-navbar");
	}

	private getAppContainer(): HTMLElement | null {
		const internal = this.app as App & {
			dom?: { appContainerEl?: HTMLElement };
		};
		return internal.dom?.appContainerEl ?? document.body;
	}
}
