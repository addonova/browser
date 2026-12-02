type AttributeValue = string;

class MutationRegistry {
  private readonly observers = new Set<FakeMutationObserver>();
  private scheduled = false;

  add(observer: FakeMutationObserver): void {
    this.observers.add(observer);
  }

  remove(observer: FakeMutationObserver): void {
    this.observers.delete(observer);
  }

  notify(): void {
    if (this.scheduled) {
      return;
    }

    this.scheduled = true;
    queueMicrotask(() => {
      this.scheduled = false;

      for (const observer of [...this.observers]) {
        observer.notify();
      }
    });
  }

  dispose(): void {
    this.observers.clear();
  }
}

class FakeMutationObserver {
  private active = false;

  constructor(
    private readonly callback: MutationCallback,
    private readonly registry: MutationRegistry,
  ) {}

  observe(_target: Node, _options?: MutationObserverInit): void {
    this.active = true;
    this.registry.add(this);
  }

  disconnect(): void {
    this.active = false;
    this.registry.remove(this);
  }

  takeRecords(): MutationRecord[] {
    return [];
  }

  notify(): void {
    if (this.active) {
      this.callback([], this as unknown as MutationObserver);
    }
  }
}

class FakeNode {
  parentNode: FakeNode | null = null;
  readonly children: FakeNode[] = [];
  private text = '';

  constructor(
    protected readonly registry: MutationRegistry,
    readonly ownerDocument: FakeDocument,
  ) {}

  get textContent(): string {
    return this.text + this.children.map((child) => child.textContent).join('');
  }

  set textContent(value: string) {
    this.text = value;
    this.children.length = 0;
    this.registry.notify();
  }

  get isConnected(): boolean {
    let node: FakeNode = this;

    while (node.parentNode !== null) {
      node = node.parentNode;
    }

    return node === this.ownerDocument.documentElement;
  }

  append(...nodes: FakeNode[]): void {
    for (const node of nodes) {
      node.detach();
      node.parentNode = this;
      this.children.push(node);
    }

    this.registry.notify();
  }

  prepend(...nodes: FakeNode[]): void {
    for (const node of [...nodes].reverse()) {
      node.detach();
      node.parentNode = this;
      this.children.unshift(node);
    }

    this.registry.notify();
  }

  before(...nodes: FakeNode[]): void {
    this.insertRelative(nodes, 0);
  }

  after(...nodes: FakeNode[]): void {
    this.insertRelative(nodes, 1);
  }

  replaceWith(node: FakeNode): void {
    const parent = this.parentNode;

    if (parent === null) {
      return;
    }

    const index = parent.children.indexOf(this);
    node.detach();
    node.parentNode = parent;
    parent.children[index] = node;
    this.parentNode = null;
    this.registry.notify();
  }

  remove(): void {
    if (this.detach()) {
      this.registry.notify();
    }
  }

  querySelector(_selector: string): FakeElement | null {
    return null;
  }

  private insertRelative(nodes: readonly FakeNode[], offset: number): void {
    const parent = this.parentNode;

    if (parent === null) {
      return;
    }

    const index = parent.children.indexOf(this);

    for (const node of nodes) {
      node.detach();
      node.parentNode = parent;
    }

    parent.children.splice(index + offset, 0, ...nodes);
    this.registry.notify();
  }

  private detach(): boolean {
    const parent = this.parentNode;

    if (parent === null) {
      return false;
    }

    const index = parent.children.indexOf(this);

    if (index !== -1) {
      parent.children.splice(index, 1);
    }

    this.parentNode = null;

    return true;
  }
}

class FakeElement extends FakeNode {
  readonly tagName: string;
  readonly style: Record<string, string> = {};
  readonly attributes = new Map<string, AttributeValue>();
  src = '';
  private shadowRoot: FakeShadowRoot | undefined;

  constructor(
    tagName: string,
    registry: MutationRegistry,
    ownerDocument: FakeDocument,
  ) {
    super(registry, ownerDocument);
    this.tagName = tagName.toLowerCase();
  }

  get id(): string {
    return this.attributes.get('id') ?? '';
  }

  set id(value: string) {
    this.setAttribute('id', value);
  }

  setAttribute(name: string, value: string): void {
    this.attributes.set(name, String(value));
    this.registry.notify();
  }

  getAttribute(name: string): string | null {
    return this.attributes.get(name) ?? null;
  }

  removeAttribute(name: string): void {
    this.attributes.delete(name);
    this.registry.notify();
  }

  attachShadow(_init: ShadowRootInit): FakeShadowRoot {
    this.shadowRoot = new FakeShadowRoot(this.registry, this.ownerDocument);

    return this.shadowRoot;
  }

  override querySelector(selector: string): FakeElement | null {
    return findDescendant(this, selector);
  }

  matches(compound: string): boolean {
    if (compound.startsWith('#')) {
      return this.id === compound.slice(1);
    }

    if (compound.startsWith('[') && compound.endsWith(']')) {
      const body = compound.slice(1, -1);
      const equals = body.indexOf('=');

      if (equals === -1) {
        return this.attributes.has(body.trim());
      }

      const name = body.slice(0, equals).trim();
      const value = body.slice(equals + 1).trim().replace(/^['"]|['"]$/g, '');

      return this.attributes.get(name) === value;
    }

    return this.tagName === compound.toLowerCase();
  }
}

class FakeShadowRoot extends FakeNode {
  override querySelector(selector: string): FakeElement | null {
    return findDescendant(this, selector);
  }
}

class FakeDocument {
  readonly documentElement: FakeElement;
  readonly body: FakeElement;

  constructor(private readonly registry: MutationRegistry) {
    this.documentElement = new FakeElement('html', registry, this);
    this.body = new FakeElement('body', registry, this);
    this.body.parentNode = this.documentElement;
    this.documentElement.children.push(this.body);
  }

  createElement(tagName: string): FakeElement {
    return new FakeElement(tagName, this.registry, this);
  }

  querySelector(selector: string): FakeElement | null {
    return findDescendant(this.documentElement, selector);
  }
}

function findDescendant(root: FakeNode, selector: string): FakeElement | null {
  const compounds = selector.trim().split(/\s+/);

  if (compounds.length === 0 || compounds.some((compound) => compound === '')) {
    return null;
  }

  for (const candidate of descendants(root)) {
    if (matchesChain(candidate, compounds)) {
      return candidate;
    }
  }

  return null;
}

function matchesChain(node: FakeElement, compounds: readonly string[]): boolean {
  const last = compounds[compounds.length - 1];

  if (last === undefined || !node.matches(last)) {
    return false;
  }

  let ancestor = node.parentNode;
  let index = compounds.length - 2;

  while (index >= 0) {
    if (ancestor === null) {
      return false;
    }

    const compound = compounds[index];

    if (compound !== undefined && ancestor instanceof FakeElement) {
      if (ancestor.matches(compound)) {
        index -= 1;
      }
    }

    ancestor = ancestor.parentNode;
  }

  return true;
}

function* descendants(root: FakeNode): Generator<FakeElement> {
  for (const child of root.children) {
    if (child instanceof FakeElement) {
      yield child;
    }

    yield* descendants(child);
  }
}

export interface TestDom {
  readonly window: Window;
  readonly document: Document;
  readonly MutationObserver: typeof MutationObserver;
  dispose(): void;
}

export function createTestDom(): TestDom {
  const registry = new MutationRegistry();
  const document = new FakeDocument(registry) as unknown as Document;
  const MutationObserverConstructor = class extends FakeMutationObserver {
    constructor(callback: MutationCallback) {
      super(callback, registry);
    }
  } as unknown as typeof MutationObserver;
  const window = Object.assign(new EventTarget(), {
    document,
    MutationObserver: MutationObserverConstructor,
  }) as unknown as Window;

  return {
    window,
    document,
    MutationObserver: MutationObserverConstructor,
    dispose(): void {
      registry.dispose();
    },
  };
}
