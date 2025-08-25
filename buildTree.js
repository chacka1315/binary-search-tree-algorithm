import { mergeSort } from "./mergeSort.js";
import { cleenSortedArray } from "./cleenArray.js";
import { Node } from "./node.js";

function buildTreeWithSortedArr(array, start = 0, end = array.length - 1) {
  if (start > end) return null;

  const mid = start + Math.floor((end - start) / 2);
  const root = new Node(array[mid]);
  root.left = buildTreeWithSortedArr(array, start, mid - 1);
  root.right = buildTreeWithSortedArr(array, mid + 1, end);
  return root;
}

export function buildTree(array) {
  const sortedArr = mergeSort(array);
  const sortedAndCleenArr = cleenSortedArray(sortedArr);
  return buildTreeWithSortedArr(sortedAndCleenArr);
}
