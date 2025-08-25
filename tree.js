import { prettyPrint } from "./prettyPrint.js";
import { buildTree } from "./buildTree.js";
export class Tree {
  #root;
  constructor(array) {
    this.#root = buildTree(array);
  }

  print() {
    prettyPrint(this.#root);
  }
}
