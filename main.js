import { Tree } from "./tree.js";

function getRandomArray(max, length) {
  let arr = [];
  for (let i = 0; i <= length; i++) {
    const numb = Math.floor(Math.random() * (max + 1));
    arr.push(numb);
  }
  return arr;
}

const array = getRandomArray(100, 10);
const tree = new Tree(array); // sort, removes duplicates and build tree class

tree.print(); // print a balanced tree in console using prettyPrint
console.log(tree.isBalanced); // true

//traversal callback to get data
const getData = (root) => {
  output.push(root.data);
};

let output = [];
tree.levelOrderForEach(getData);
console.log("Lvl order traversal :", output);

output = [];
tree.inOrderForEach(getData);
console.log("Inorder traversal :", output);

output = [];
tree.preOrderForEach(getData);
console.log("Pre order traversal :", output);

output = [];
tree.postOrderForEach(getData);
console.log("Post order traversal :", output);

//insertion to unbalance the tree
for (let i = 1; i <= 5; i++) {
  tree.insert(100 + 2 * i);
}

tree.print(); //print an unbalanced tree
console.log(tree.isBalanced); // false
tree.reBalance(); //rebalnce the tree
console.log(tree.isBalanced); // true
tree.print(); // print a rebalanced beautiful tree

//check outputs after balance
output = [];
tree.levelOrderForEach(getData);
console.log("Lvl order traversal :", output);

output = [];
tree.inOrderForEach(getData);
console.log("Inorder traversal :", output);

output = [];
tree.preOrderForEach(getData);
console.log("Pre order traversal :", output);

output = [];
tree.postOrderForEach(getData);
console.log("Post order traversal :", output);
