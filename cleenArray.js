export function cleenSortedArray(array) {
  let cleenedArray = [];
  for (let i = 0; i < array.length; i++) {
    array[i] !== array[i - 1] && cleenedArray.push(array[i]);
  }
  return cleenedArray;
}
