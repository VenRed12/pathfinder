// Small binary-heap priority queue. Weighted search algorithms all need
// "give me the cheapest thing I haven't looked at yet" - this is that.
//
// Uses lazy deletion for decrease-key: rather than hunting through the
// heap to update a node's priority in place, we just push the new
// (better) priority again and skip any popped entry that's gone stale.
// Simpler to read correctly than a true decrease-key heap, and at the
// grid sizes this visualizer runs, the extra entries cost nothing you'd notice.
export default class PriorityQueue {
  constructor(compare) {
    this.items = [];
    this.compare = compare; // (a, b) => negative if a before b
  }

  get size() {
    return this.items.length;
  }

  isEmpty() {
    return this.items.length === 0;
  }

  push(item) {
    this.items.push(item);
    this._bubbleUp(this.items.length - 1);
  }

  pop() {
    if (this.items.length === 0) return undefined;
    const top = this.items[0];
    const last = this.items.pop();
    if (this.items.length > 0) {
      this.items[0] = last;
      this._bubbleDown(0);
    }
    return top;
  }

  _bubbleUp(index) {
    while (index > 0) {
      const parent = (index - 1) >> 1;
      if (this.compare(this.items[index], this.items[parent]) < 0) {
        [this.items[index], this.items[parent]] = [this.items[parent], this.items[index]];
        index = parent;
      } else break;
    }
  }

  _bubbleDown(index) {
    const n = this.items.length;
    while (true) {
      const left = index * 2 + 1;
      const right = index * 2 + 2;
      let smallest = index;
      if (left < n && this.compare(this.items[left], this.items[smallest]) < 0) smallest = left;
      if (right < n && this.compare(this.items[right], this.items[smallest]) < 0) smallest = right;
      if (smallest === index) break;
      [this.items[index], this.items[smallest]] = [this.items[smallest], this.items[index]];
      index = smallest;
    }
  }
}
