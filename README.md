# Binary Search Tree (BST) Implementation
A Binary Search Tree implemented in JavaScript, developed as part of the JavaScript curriculum of The Odin Project focusing on Data Structures and Algorithms.
This project reinforces understanding of hierarchical data structures, tree traversal algorithms, and efficient search operations.

## 🚀 Overview
The BST project implements a tree-based data structure where each node has:
- a value
- a left child (values smaller than the node)
- a right child (values greater than the node)
The tree supports insertion, search, and traversal operations, which help to efficiently manage sorted data.

## ✨ Features
- Insert values into the tree while maintaining BST property
- Search for a value efficiently
- Remove nodes from the tree
- Compute tree height and size
- Traverse the tree in: Level-order traversal, Inorder traversal Pre-order traversal, Post-order traversal
- Use prettyPrint function to display the tree
- rebalancing trees

## 🧱 Built With
1. Tools
- JavaScript (ES6+) — core language for implementing BST
- Node.js  — for running test scripts

2. Key Concepts
- Nodes and pointers
- Recursive algorithms for traversal and search
- Time complexity: Best/Average: O(log n) for search/insert, Worst-case: O(n) (degenerate tree)


## 🛠️ Getting Started
Clone the repository:
```
git clone https://github.com/chacka1315/binary-search-tree-algorithm.git
cd binary-search-tree-algorithm
node main.js
```
Observe the outputs like this ⬇️!
```
│           ┌── 110
│       ┌── 108
│       │   └── 106
│   ┌── 104
│   │   │   ┌── 102
│   │   └── 93
│   │       └── 78
└── 61
    │       ┌── 54
    │   ┌── 52
    │   │   └── 48
    └── 30
        │   ┌── 24
        └── 17
```


## 📁 Project Structure
```
binary-search-tree-algorithm/
├── README.md
├── main.js               # Demo / entry
├── tree.js               # Binary Search Tree implementation
├── node.js               # Tree node class
├── buildTree.js          # Build tree helpers (from arrays/input)
├── cleenArray.js         # Input cleaning / preprocessing utilities
├── mergeSort.js          # Sorting utility used by builders
├── prettyPrint.js        # Console tree visualization
└── .git/                 
```
