import { Tree } from "./tree.js";

const arr1 = [1, 2, 3, 4, 5, 6, 7];
const arr2 = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree1 = new Tree(arr1);
const tree2 = new Tree(arr2);
// tree1.insert();
tree1.print(tree1.root);
tree1.levelOrderForEach(console.log);
// tree1.find(4);

// tree2.print(tree2.root);
