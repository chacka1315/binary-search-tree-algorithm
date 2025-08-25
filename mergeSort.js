export function mergeSort(arr) {
  let l = arr.length;
  let mid = Math.floor(l / 2);
  if (l === 1) {
    return arr;
  } else {
    let tab1 = mergeSort(arr.slice(0, mid));
    let tab2 = mergeSort(arr.slice(mid, l + 1));
    let tabMerged = [];
    let i = 0;
    let j = 0;

    while (i < tab1.length && j < tab2.length) {
      tab1[i] < tab2[j] ? tabMerged.push(tab1[i++]) : tabMerged.push(tab2[j++]);
    }

    for (; i < tab1.length; i++) {
      tabMerged.push(tab1[i]);
    }

    for (; j < tab2.length; j++) {
      tabMerged.push(tab2[j]);
    }
    return tabMerged;
  }
}
