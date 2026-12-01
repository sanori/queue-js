'use strict';

function Q() {
  this._stack1 = [];
  this._stack2 = [];
}

Q.prototype = {
  push(item) {
    this._stack1.push(item);
  },
  at(i) {
    if (i === 0) {
      return (this._stack2.length > 0) ? this._stack2.at(-1) : this._stack1.at(0);
    }
    if (i === -1) {
      return (this._stack1.length > 0) ? this._stack1.at(-1) : this._stack2.at(0);
    }
    return undefined;
  },
  shift() {
    if (this._stack2.length === 0) {
      const tmp = this._stack2;
      this._stack2 = this._stack1.reverse();
      this._stack1 = tmp;
    }
    return this._stack2.pop();
  },
  get length() {
    return this._stack1.length + this._stack2.length;
  }
};

module.exports = Q;
