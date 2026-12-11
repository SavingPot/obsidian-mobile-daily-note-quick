var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => DailyNoteQuickPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian6 = require("obsidian");

// src/types.ts
var import_obsidian = require("obsidian");
var DEFAULT_ICON = "calendar-days";
var DEFAULT_SETTINGS = {
  enabled: true,
  openOnStartup: false,
  position: "left",
  icon: DEFAULT_ICON
};
function isMobileUi() {
  return import_obsidian.Platform.isMobileApp;
}

// src/i18n.ts
var import_obsidian2 = require("obsidian");
var zh = {
  commandOpenToday: "打开今日日记",
  buttonTooltip: "打开今日日记",
  noticeCoreDisabled: "未找到「日记」命令。请先在「设置 → 核心插件」里启用「日记」。",
  settingsTitle: "手机端今日日记快捷入口",
  settingsEnabledName: "显示顶栏按钮",
  settingsEnabledDesc: "在手机端顶栏显示「打开今日日记」按钮。关掉后这两个功能互不影响，仍然可以用启动时自动打开或命令。",
  settingsStartupName: "启动时自动打开今日日记",
  settingsStartupDesc: "每次打开 Obsidian（手机端）自动执行一次「打开今日日记」，会覆盖上次停留的标签页。",
  settingsPositionName: "按钮位置",
  settingsPositionDesc: "按钮放在顶栏按钮组的哪一侧。",
  positionLeft: "最左侧",
  positionRight: "最右侧",
  settingsIconName: "图标",
  settingsIconDesc: "Lucide 图标 ID，例如 calendar-days、calendar、notebook-pen。留空则使用 calendar-days。",
  settingsDesktopHint: "以上功能只在手机端（含平板）生效，桌面端由核心「日记」插件自带的日历图标负责。"
};
var en = {
  commandOpenToday: "Open today's daily note",
  buttonTooltip: "Open today's daily note",
  noticeCoreDisabled: 'The "Daily notes" command was not found. Enable the core "Daily notes" plugin under Settings > Core plugins.',
  settingsTitle: "Mobile daily note quick action",
  settingsEnabledName: "Show the top bar button",
  settingsEnabledDesc: `Show an "Open today's daily note" button in the mobile top bar. Both features are independent, so the startup action and the command keep working when this is off.`,
  settingsStartupName: "Open today's daily note on startup",
  settingsStartupDesc: `Runs "Open today's daily note" once every time Obsidian starts on mobile. It replaces the tab that would otherwise be restored.`,
  settingsPositionName: "Button position",
  settingsPositionDesc: "Which side of the top bar button group the button goes to.",
  positionLeft: "Far left",
  positionRight: "Far right",
  settingsIconName: "Icon",
  settingsIconDesc: "Lucide icon id, e.g. calendar-days, calendar, notebook-pen. Leave empty to use calendar-days.",
  settingsDesktopHint: "Everything above only applies on mobile (phones and tablets); on desktop the core Daily notes plugin already provides a calendar icon."
};
function detectLang() {
  const locale = (import_obsidian2.moment.locale() || "en").toLowerCase();
  return locale.startsWith("zh") ? "zh" : "en";
}
function getStrings() {
  return detectLang() === "zh" ? zh : en;
}

// src/navbar.ts
var import_obsidian4 = require("obsidian");

// src/dailyNote.ts
var import_obsidian3 = require("obsidian");
var DAILY_NOTES_COMMAND = "daily-notes";
function openTodayDailyNote(app, strings) {
  const commands = app.commands;
  if (!(commands == null ? void 0 : commands.executeCommandById)) return;
  const executed = commands.executeCommandById(DAILY_NOTES_COMMAND);
  if (!executed) new import_obsidian3.Notice(strings.noticeCoreDisabled);
}
function maybeOpenOnStartup(app, settings, strings) {
  if (!settings.openOnStartup) return;
  openTodayDailyNote(app, strings);
}

// src/navbar.ts
var BUTTON_CLASS = "mobile-daily-note-action";
var ACTIONS_CLASS = "mobile-navbar-actions";
var MobileNavbarButton = class {
  constructor(app, getSettings, getStrings2) {
    this.app = app;
    this.getSettings = getSettings;
    this.getStrings = getStrings2;
    this.buttonEl = null;
    this.appContainerEl = null;
    this.navBarEl = null;
    this.observer = null;
  }
  /** Starts injecting the button. Does nothing outside the mobile app. */
  start() {
    if (!isMobileUi()) return;
    this.observer = new MutationObserver(() => this.ensure());
    this.observe();
    this.ensure();
  }
  /** Removes the button and stops watching the UI. */
  stop() {
    var _a, _b;
    (_a = this.observer) == null ? void 0 : _a.disconnect();
    this.observer = null;
    (_b = this.buttonEl) == null ? void 0 : _b.detach();
    this.buttonEl = null;
    this.appContainerEl = null;
    this.navBarEl = null;
  }
  /** Re-applies the current settings (position, icon, visibility). */
  refresh() {
    var _a;
    if (!isMobileUi()) return;
    (_a = this.buttonEl) == null ? void 0 : _a.detach();
    this.buttonEl = null;
    this.ensure();
  }
  observe() {
    var _a, _b, _c;
    const appContainer = this.getAppContainer();
    if (appContainer && appContainer !== this.appContainerEl) {
      (_a = this.observer) == null ? void 0 : _a.disconnect();
      this.appContainerEl = appContainer;
      (_b = this.observer) == null ? void 0 : _b.observe(appContainer, { childList: true });
    }
    const navBar = this.getNavBar();
    if (navBar && navBar !== this.navBarEl) {
      (_c = this.observer) == null ? void 0 : _c.observe(navBar, { childList: true, subtree: true });
      this.navBarEl = navBar;
    }
  }
  ensure() {
    var _a, _b;
    const settings = this.getSettings();
    if (!settings.enabled) {
      (_a = this.buttonEl) == null ? void 0 : _a.detach();
      this.buttonEl = null;
      return;
    }
    this.observe();
    const actions = this.getActionsEl();
    if (!actions) return;
    if (this.buttonEl && this.buttonEl.parentElement === actions) return;
    (_b = this.buttonEl) == null ? void 0 : _b.detach();
    this.buttonEl = this.createButton(settings);
    if (settings.position === "right") actions.appendChild(this.buttonEl);
    else actions.prepend(this.buttonEl);
  }
  createButton(settings) {
    const strings = this.getStrings();
    const wrapper = document.createElement("div");
    wrapper.className = `mobile-navbar-action ${BUTTON_CLASS} tappable`;
    wrapper.setAttribute("aria-label", strings.buttonTooltip);
    wrapper.setAttribute("data-tooltip-position", "bottom");
    const iconEl = wrapper.createSpan({ cls: "clickable-icon" });
    (0, import_obsidian4.setIcon)(iconEl, settings.icon.trim() || DEFAULT_ICON);
    const activate = (event) => {
      event.preventDefault();
      event.stopPropagation();
      openTodayDailyNote(this.app, this.getStrings());
    };
    wrapper.addEventListener("click", activate);
    wrapper.addEventListener("contextmenu", activate);
    return wrapper;
  }
  getActionsEl() {
    const navBar = this.getNavBar();
    if (!navBar) return null;
    return navBar.querySelector(`.${ACTIONS_CLASS}`);
  }
  /**
   * The bar is exposed as `app.mobileNavBar` at runtime; the DOM lookup is a
   * fallback in case that property changes.
   */
  getNavBar() {
    var _a;
    const internal = this.app;
    const fromApp = (_a = internal.mobileNavBar) == null ? void 0 : _a.containerEl;
    if (fromApp) return fromApp;
    return document.querySelector(".mobile-navbar");
  }
  getAppContainer() {
    var _a, _b;
    const internal = this.app;
    return (_b = (_a = internal.dom) == null ? void 0 : _a.appContainerEl) != null ? _b : document.body;
  }
};

// src/settings.ts
var import_obsidian5 = require("obsidian");
var DailyNoteQuickSettingTab = class extends import_obsidian5.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    const s = this.plugin.strings;
    containerEl.empty();
    new import_obsidian5.Setting(containerEl).setName(s.settingsTitle).setHeading();
    new import_obsidian5.Setting(containerEl).setName(s.settingsEnabledName).setDesc(s.settingsEnabledDesc).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.enabled).onChange(async (value) => {
        this.plugin.settings.enabled = value;
        await this.plugin.saveSettings();
        this.plugin.refreshButton();
      })
    );
    new import_obsidian5.Setting(containerEl).setName(s.settingsStartupName).setDesc(s.settingsStartupDesc).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.openOnStartup).onChange(async (value) => {
        this.plugin.settings.openOnStartup = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian5.Setting(containerEl).setName(s.settingsPositionName).setDesc(s.settingsPositionDesc).addDropdown(
      (dropdown) => dropdown.addOption("left", s.positionLeft).addOption("right", s.positionRight).setValue(this.plugin.settings.position).onChange(async (value) => {
        this.plugin.settings.position = value;
        await this.plugin.saveSettings();
        this.plugin.refreshButton();
      })
    );
    new import_obsidian5.Setting(containerEl).setName(s.settingsIconName).setDesc(s.settingsIconDesc).addText(
      (text) => text.setPlaceholder("calendar-days").setValue(this.plugin.settings.icon).onChange(async (value) => {
        this.plugin.settings.icon = value.trim();
        await this.plugin.saveSettings();
        this.plugin.refreshButton();
      })
    );
    containerEl.createEl("p", { text: s.settingsDesktopHint, cls: "setting-item-description" });
  }
};

// main.ts
var DailyNoteQuickPlugin = class extends import_obsidian6.Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULT_SETTINGS };
    this.strings = getStrings();
    this.navbarButton = null;
  }
  async onload() {
    await this.loadSettings();
    if (!isMobileUi()) return;
    this.navbarButton = new MobileNavbarButton(
      this.app,
      () => this.settings,
      () => this.strings
    );
    this.addCommand({
      id: "open-today",
      name: this.strings.commandOpenToday,
      callback: () => openTodayDailyNote(this.app, this.strings)
    });
    this.addSettingTab(new DailyNoteQuickSettingTab(this.app, this));
    this.app.workspace.onLayoutReady(() => {
      var _a;
      (_a = this.navbarButton) == null ? void 0 : _a.start();
      maybeOpenOnStartup(this.app, this.settings, this.strings);
    });
  }
  onunload() {
    var _a;
    (_a = this.navbarButton) == null ? void 0 : _a.stop();
    this.navbarButton = null;
  }
  /** Re-injects the button after a settings change. */
  refreshButton() {
    var _a;
    (_a = this.navbarButton) == null ? void 0 : _a.refresh();
  }
  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
};
