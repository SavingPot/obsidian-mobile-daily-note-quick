import "./setup";

import { MobileNavbarButton } from "../src/navbar";
import { maybeOpenOnStartup, openTodayDailyNote } from "../src/dailyNote";
import type { QuickSettings } from "../src/types";
import type { Strings } from "../src/i18n";
import { notices } from "obsidian";

const BUTTON_CLASS = "mobile-daily-note-action";
const ACTION_NAMES = ["back", "forward", "quick-switcher", "new-tab", "tabs", "menu"];

let failures = 0;

function check(name: string, condition: boolean): void {
	if (condition) {
		console.log(`  ok   ${name}`);
		return;
	}
	failures++;
	console.log(`  FAIL ${name}`);
}

const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

const strings = {
	commandOpenToday: "打开今日日记",
	buttonTooltip: "打开今日日记",
	noticeCoreDisabled: "未启用日记插件",
} as Strings;

/** Builds the same DOM shape Obsidian creates for the mobile top bar. */
function buildNavBar() {
	const appContainer = document.createElement("div");
	appContainer.className = "app-container";

	const navBar = document.createElement("div");
	navBar.className = "mobile-navbar mod-raised";

	const actions = document.createElement("div");
	actions.className = "mobile-navbar-actions";
	for (const name of ACTION_NAMES) {
		const action = document.createElement("div");
		action.className = `mobile-navbar-action mobile-navbar-action-${name}`;
		actions.appendChild(action);
	}

	navBar.appendChild(actions);
	appContainer.appendChild(navBar);
	document.body.appendChild(appContainer);

	return { appContainer, navBar, actions };
}

function makeApp(dom: ReturnType<typeof buildNavBar>, commandExists = true) {
	const executed: string[] = [];
	const app = {
		commands: {
			executeCommandById: (id: string) => {
				executed.push(id);
				return commandExists;
			},
		},
		dom: { appContainerEl: dom.appContainer },
		mobileNavBar: { containerEl: dom.navBar },
	};
	return { app: app as never, executed };
}

const settings = (patch: Partial<QuickSettings> = {}): QuickSettings => ({
	enabled: true,
	openOnStartup: false,
	position: "left",
	icon: "calendar-days",
	...patch,
});

function buttonIn(actions: HTMLElement): HTMLElement | null {
	return actions.querySelector<HTMLElement>(`.${BUTTON_CLASS}`);
}

function iconOf(button: HTMLElement | null): string | null {
	return button?.querySelector<HTMLElement>("[data-icon]")?.getAttribute("data-icon") ?? null;
}

async function main(): Promise<void> {
	console.log("navbar button");

	const dom = buildNavBar();
	const { app, executed } = makeApp(dom);
	let current = settings();
	const button = new MobileNavbarButton(
		app,
		() => current,
		() => strings
	);

	button.start();
	const el = buttonIn(dom.actions);
	check("button is injected", el !== null);
	check("button is the first action (far left)", dom.actions.firstElementChild === el);
	check("button reuses the native action classes", el?.classList.contains("mobile-navbar-action") === true);
	check("button has a tooltip", el?.getAttribute("aria-label") === strings.buttonTooltip);
	check("button uses the configured icon", iconOf(el) === "calendar-days");
	check("other actions are untouched", dom.actions.children.length === ACTION_NAMES.length + 1);

	el?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
	check("click runs the core command", executed.join(",") === "daily-notes");

	console.log("settings");

	current = settings({ enabled: false });
	button.refresh();
	check("disabled removes the button", buttonIn(dom.actions) === null);

	current = settings({ icon: "calendar" });
	button.refresh();
	const reAdded = buttonIn(dom.actions);
	check("re-enabling injects again", reAdded !== null);
	check("icon change is applied", iconOf(reAdded) === "calendar");

	current = settings({ position: "right" });
	button.refresh();
	check("right position is the last action", dom.actions.lastElementChild === buttonIn(dom.actions));

	console.log("top bar rebuild");

	dom.actions.innerHTML = "";
	await tick();
	check("button comes back after the bar is rebuilt", buttonIn(dom.actions) !== null);

	dom.navBar.remove();
	dom.appContainer.appendChild(dom.navBar);
	await tick();
	check("button survives the bar being re-attached", buttonIn(dom.actions) !== null);

	button.stop();
	check("stop removes the button", buttonIn(dom.actions) === null);

	console.log("startup action");

	const startupDom = buildNavBar();
	const startupApp = makeApp(startupDom);
	maybeOpenOnStartup(
		startupApp.app,
		settings({ openOnStartup: false }),
		strings
	);
	check("startup action stays off when disabled", startupApp.executed.length === 0);

	maybeOpenOnStartup(
		startupApp.app,
		settings({ openOnStartup: true }),
		strings
	);
	check(
		"startup action opens today's daily note",
		startupApp.executed.join(",") === "daily-notes"
	);

	console.log("missing core plugin");

	const before = notices.length;
	openTodayDailyNote({ commands: { executeCommandById: () => false } } as never, strings);
	check("missing command shows a notice", notices.length === before + 1);

	process.exitCode = failures === 0 ? 0 : 1;
	console.log(failures === 0 ? "\nall checks passed" : `\n${failures} check(s) failed`);
}

void main();
