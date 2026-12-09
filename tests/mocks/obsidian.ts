// A simple mock for Obsidian API to allow tests to run without the actual environment
export class App {
  secretStorage = {
    getSecret: jest.fn(() => null as string | null),
    setSecret: jest.fn(),
    listSecrets: jest.fn(() => [] as string[]),
  };
  vault = {
    getFiles: jest.fn(() => [] as TFile[]),
    getAbstractFileByPath: jest.fn(() => null as any),
    read: jest.fn(async () => ''),
    readBinary: jest.fn(async () => new ArrayBuffer(0)),
    getName: jest.fn(() => 'Mock Vault'),
    configDir: '.obsidian',
  };
  metadataCache = {
    getCache: jest.fn(() => null as any),
    getFirstLinkpathDest: jest.fn(() => null as any),
  };
  workspace = {
    getLeavesOfType: jest.fn(() => []),
    getRightLeaf: jest.fn(),
    getLeftLeaf: jest.fn(),
    getLeaf: jest.fn(),
    revealLeaf: jest.fn(),
    on: jest.fn(),
  };
}
export class Plugin {
  constructor(public app: App, public manifest: any) {}
  loadData = jest.fn(async () => ({}));
  saveData = jest.fn(async () => {});
  addStatusBarItem = jest.fn(() => ({
    createEl: jest.fn(() => ({
      setCssStyles: jest.fn(),
      setText: jest.fn(),
    })),
  }));
  addRibbonIcon = jest.fn(() => ({
    setAttribute: jest.fn(),
  }));
  addCommand = jest.fn();
  addSettingTab = jest.fn();
  registerView = jest.fn();
  registerEvent = jest.fn();
  register = jest.fn();
  registerInterval = jest.fn();
}
export class PluginSettingTab {
  constructor(public app: App, public plugin: Plugin) {}
  getSettingDefinitions(): any[] {
    return [];
  }
}
export type SettingDefinitionItem = any;
export class Modal {
  titleEl = { setText: jest.fn() };
  contentEl = {
    empty: jest.fn(),
    addClass: jest.fn(),
    createEl: jest.fn(function createMockEl(): any {
      return {
        setCssStyles: jest.fn(),
        addEventListener: jest.fn(),
        createEl: jest.fn(createMockEl),
        createDiv: jest.fn(createMockEl),
        createSpan: jest.fn(createMockEl),
        createSvg: jest.fn(createMockEl),
        hide: jest.fn(),
        show: jest.fn(),
        setText: jest.fn(),
        getText: jest.fn(() => ''),
        addClass: jest.fn(),
        empty: jest.fn(),
      };
    }),
    createDiv: jest.fn(function createMockDiv(): any {
      return {
        empty: jest.fn(),
        setCssStyles: jest.fn(),
        addEventListener: jest.fn(),
        createEl: jest.fn(createMockDiv),
        createDiv: jest.fn(createMockDiv),
        createSpan: jest.fn(createMockDiv),
        createSvg: jest.fn(createMockDiv),
        addClass: jest.fn(),
        setText: jest.fn(),
        getText: jest.fn(() => ''),
      };
    }),
  };
  constructor(public app: App) {}
  open() {}
  close() {}
}
export class Notice {
  constructor(public message: string, public duration?: number) {}
}

export class FuzzySuggestModal<T> extends Modal {
  _value?: T;
  setPlaceholder = jest.fn();
}

export class ItemView {
  containerEl = {
    children: [
      null,
      {
        empty: jest.fn(),
        addClass: jest.fn(),
        createEl: jest.fn(() => ({
          setCssStyles: jest.fn(),
          addEventListener: jest.fn(),
        })),
        createDiv: jest.fn(() => ({
          empty: jest.fn(),
          setCssStyles: jest.fn(),
          createEl: jest.fn(() => ({})),
          createDiv: jest.fn(() => ({})),
        })),
      }
    ]
  };
  constructor(public leaf: any) {}
}
export class WorkspaceLeaf {}

export class Setting {
  nameEl: any = { setText: jest.fn() };
  descEl: any = { setText: jest.fn() };
  settingEl: any = { setCssStyles: jest.fn() };
  infoEl: any = { setCssStyles: jest.fn() };
  controlEl: any = { setCssStyles: jest.fn() };
  constructor(public containerEl: any) {}
  setName = jest.fn().mockReturnThis();
  setDesc = jest.fn().mockReturnThis();
  setHeading = jest.fn().mockReturnThis();
  addText = jest.fn().mockReturnThis();
  addButton = jest.fn((cb?: any) => {
    cb?.({
      setButtonText: jest.fn().mockReturnThis(),
      setCta: jest.fn().mockReturnThis(),
      setTooltip: jest.fn().mockReturnThis(),
      setDisabled: jest.fn().mockReturnThis(),
      setIcon: jest.fn().mockReturnThis(),
      onClick: jest.fn().mockReturnThis(),
    });
    return this;
  });
  addDropdown = jest.fn().mockReturnThis();
  addToggle = jest.fn((cb?: any) => {
    cb?.({
      setValue: jest.fn().mockReturnThis(),
      onChange: jest.fn().mockReturnThis(),
      setDisabled: jest.fn().mockReturnThis(),
    });
    return this;
  });
}

export class TAbstractFile {
  path: string = '';
  name: string = '';
}
export class TFile extends TAbstractFile {
  extension: string = '';
  basename: string = '';
}
export class TFolder extends TAbstractFile {}

export const requestUrl = jest.fn();
export const normalizePath = (path: string) => path;
export const setIcon = jest.fn();

export const parseYaml = (yaml: string) => {
  if (!yaml || !yaml.trim()) return {};
  return {};
};
export const stringifyYaml = (obj: object) => {
  return Object.entries(obj).map(([k, v]) => `${k}: ${String(v)}`).join('\n');
};

export class MarkdownRenderer {
  static render = jest.fn(async (_app: any, markdown: string, el: HTMLElement) => {
    el.createDiv({ text: markdown });
  });
}

export class Component {
  load = jest.fn();
  unload = jest.fn();
  addChild = jest.fn();
  removeChild = jest.fn();
  register = jest.fn();
  registerEvent = jest.fn();
  registerInterval = jest.fn();
}

