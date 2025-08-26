import { Tree } from "./tree.js";

const arr1 = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree1 = new Tree(arr1);
tree1.insert(2);
tree1.insert(7000);
tree1.insert(8000);
tree1.print(tree1.root);
console.log(tree1.isBalanced());

tree1.reBalance();
tree1.print(tree1.root);
console.log(tree1.isBalanced());

// tree1.find(4);

// tree2.print(tree2.root);
