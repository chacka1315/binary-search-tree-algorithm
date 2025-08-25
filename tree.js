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
}
