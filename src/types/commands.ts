import type { BrowserEvent } from '../shared/events.ts';
import type { Tab } from './tabs.ts';

export interface Command {
  readonly name?: string;
  readonly description?: string;
  readonly shortcut?: string;
}

export interface CommandsApi {
  getAll(): Promise<Command[]>;
  readonly onCommand: BrowserEvent<(command: string, tab?: Tab) => void>;
}
