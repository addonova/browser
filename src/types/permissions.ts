import type { BrowserEvent } from '../shared/events.ts';

export interface Permissions {
  readonly permissions?: readonly string[];
  readonly origins?: readonly string[];
}

export interface HostAccessRequest {
  readonly documentId?: string;
  readonly tabId?: number;
  readonly pattern?: string;
  readonly [key: string]: unknown;
}

export interface PermissionsApi {
  addHostAccessRequest(request: HostAccessRequest): Promise<void>;
  contains(permissions: Permissions): Promise<boolean>;
  removeHostAccessRequest(request: HostAccessRequest): Promise<void>;
  request(permissions: Permissions): Promise<boolean>;
  remove(permissions: Permissions): Promise<boolean>;
  getAll(): Promise<Permissions>;
  readonly onAdded: BrowserEvent<(permissions: Permissions) => void>;
  readonly onRemoved: BrowserEvent<(permissions: Permissions) => void>;
}
