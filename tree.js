import { prettyPrint } from "./prettyPrint.js";
import { buildTree } from "./buildTree.js";
import { Node } from "./node.js";

export class Tree {
  #root;
  constructor(array) {
    this.#root = buildTree(array);
  }

  print() {
    prettyPrint(this.#root);
  }

  insert(value, root = this.#root) {
    if (root === null) return new Node(value);
    if (root.data === value) return root;
    if (value < root.data) {
      root.left = this.insert(value, root.left);
    } else {
      root.right = this.insert(value, root.right);
    }
    return root;
  }

  deleteItem(value, root = this.#root) {
    if (root === null) return root;
    if (root.data === value && root.left === null && root.right === null) {
      return null;
    }
    if (root.data === value && (root.left === null || root.right === null)) {
      return root.left ? root.left : root.right;
    }
    if (root.data === value && root.left && root.right) {
      let inorderSuccessor = undefined;
      let node = root.right;

      while (node.left !== null) {
        node = node.left;
      }

      inorderSuccessor = node.data;
      this.deleteItem(inorderSuccessor, root);
      root.data = inorderSuccessor;
      return root;
    }

    if (value < root.data) {
      root.left = this.deleteItem(value, root.left);
    } else {
      root.right = this.deleteItem(value, root.right);
    }
    return root;
  }

  find(value, root = this.#root) {
    if (root === null) return null;

    let node;
    if (value === root.data) return root;

    if (value < root.data) {
      node = this.find(value, root.left);
    } else {
      node = this.find(value, root.right);
    }
    return node;
  }

  levelOrderForEach(callback) {
    if (!callback) throw new Error("A callback is required!");
    const root = this.#root;
    if (root === null) return;

    let queue = [];
    queue.push(root);
    while (queue.length) {
      callback(queue[0]);
      if (queue[0].left) queue.push(queue[0].left);
      if (queue[0].right) queue.push(queue[0].right);
      queue.shift();
    }
  }

  levelOrderForEachRec(callback, queue = [this.#root]) {
    if (this.#root === null || !queue.length) return;

    queue[0].left && queue.push(queue[0].left);
    queue[0].right && queue.push(queue[0].right);

    callback(queue.shift().data);
    this.levelOrderForEach(callback, queue);
  }

  inOrderForEach(callback, root = this.#root) {
    if (!callback) throw new Error("A callback is required!");
    if (root === null) return;

    this.inOrderForEach(callback, root.left);
    callback(root.data);
    this.inOrderForEach(callback, root.right);
  }

  preOrderForEach(callback, root = this.#root) {
    if (!callback) throw new Error("A callback is required!");
    if (root === null) return;

    callback(root.data);
    this.inOrderForEach(callback, root.left);
    this.inOrderForEach(callback, root.right);
  }

  postOrderForEach(callback, root = this.#root) {
    if (!callback) throw new Error("A callback is required!");
    if (root === null) return;

    this.inOrderForEach(callback, root.left);
    this.inOrderForEach(callback, root.right);
    callback(root.data);
  }

  height(value) {
    const root = this.find(value);
    if (root === null) return null;

    const getHeight = (root) => {
      if (root === null) return -1;
      return 1 + Math.max(getHeight(root.left), getHeight(root.right));
    };
    return getHeight(root);
  }

  depth(value, root = this.#root) {
    if (root === null) return null;

    if (value === root.data) return 0;

    if (value < root.data) {
      const leftDepth = this.depth(value, root.left);
      return leftDepth !== null ? 1 + leftDepth : null;
    } else {
      const rightDepth = this.depth(value, root.right);
      return rightDepth !== null ? 1 + rightDepth : null;
    }
  }

  isBalanced() {
    let balance = true;
    const getSubstreesHeightDifference = (root) => {
      const leftHeight = root.left ? 1 + this.height(root.left.data) : 0;
      const rightHeight = root.right ? 1 + this.height(root.right.data) : 0;
      if (Math.abs(leftHeight - rightHeight) > 1) {
        balance = false;
      }
    };
    this.levelOrderForEach(getSubstreesHeightDifference);
    return balance;
  }

  reBalance() {
    let array = [];
    const getTreeArray = (root) => {
      array.push(root.data);
    };
    this.levelOrderForEach(getTreeArray);
    this.#root = buildTree(array);
  }
}
