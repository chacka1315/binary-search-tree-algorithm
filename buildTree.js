import { mergeSort } from "./mergeSort.js";
import { cleenSortedArray } from "./cleenArray.js";
import { Node } from "./node.js";

export function buildTree(array, start = 0, end = array.length - 1) {
  if (start > end) return null;

  const mid = start + Math.floor((end - start) / 2);
  const root = new Node(array[mid]);
  root.left = buildTree(array, start, mid - 1);
  root.rigth = buildTree(array, mid + 1, end);
  return root;
}

const test = [1, 7, 4, 23, 8];
const arr = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const sortedArr = mergeSort(arr);
const sortedAndCleenArr = cleenSortedArray(sortedArr);
