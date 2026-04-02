
class AriadneThread {
  #mapping = null;
  #length = 0;

  get length() {
    return this.#length;
  }

  constructor(rootNode, getMarkerFn, nodeFilter = NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT) {
    if (!(rootNode instanceof Node)) {
      throw new Error('Type Error: AriadneThread argument is not an instance of Node');
    }
    this.#mapping = new ThreadItem(0, 0, null, this.#createMapping(rootNode, getMarkerFn));
  }

  #createMapping(rootNode, getMarkerFn, path=[0]) {
    const thread = [];
    const walker = document.createTreeWalker(
      rootNode,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
    );

    let node = walker.firstChild();
    let index = 0;
    while (node !== null) {
      const marker = getMarkerFn?.(node) || null;
      const children = this.#createMapping(node, getMarkerFn, [...path, index]);

      if (marker || children.length) {
        const item = new ThreadItem(
          index,
          path,
          marker,
          children,
        );
        thread.push(item);
        this.#length++;
      }
      node = walker.nextSibling();
      ++index;
    }

    return thread;
  }

  *follow(rootNode) {
    yield* this.#follow(rootNode, this.#mapping);
  }

  *#follow(rootNode, threadNode) {
    for (const child of threadNode.children) {
      const node = rootNode.childNodes[child.index];
      if (child.marker !== null) {
        yield { node, marker: child.marker };
      }
      yield* this.#follow(node, child);
    }
  }

  [Symbol.iterator] = function*() {
    yield* this.#mapping;
  }
}

class ThreadItem {
  #index = null;
  #path = 0;
  #marker = null;
  #children = [];

  get index() {
    return this.#index;
  }

  get path() {
    return [...this.#path];
  }

  get depth() {
    return this.#path.length;
  }

  get marker() {
    return this.#marker;
  }

  get children() {
    return [...this.#children];
  }

  constructor(index, path, marker=null, children=[]) {
    this.#index = index;
    this.#path = path;
    this.#marker = marker;
    this.#children = children;
  }

  [Symbol.iterator] = function*() {
    for (const item of this.children) {
      yield item;
      yield* item;
    }
  }
}

export default {
  Thread: AriadneThread,
};
