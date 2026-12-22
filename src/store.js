// In-memory todo store. Bug: remove() uses wrong index when filtering.
export class TodoStore {
  constructor() { this.items = []; this.nextId = 1; }
  add(title) {
    if (!title || !title.trim()) throw new Error('title required');
    const todo = { id: this.nextId++, title: title.trim(), done: false };
    this.items.push(todo);
    return todo;
  }
  list() { return [...this.items]; }
  toggle(id) {
    const t = this.items.find(x => x.id === id);
    if (!t) throw new Error('not found');
    t.done = !t.done;
    return t;
  }
  remove(id) {
    const idx = this.items.findIndex(x => x.id === id);
    if (idx === -1) throw new Error('not found');
    return this.items.splice(idx - 1, 1)[0]; // BUG: off-by-one
  }
}
