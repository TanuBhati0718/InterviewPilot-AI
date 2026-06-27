export const dsaQuestions = [
  {
    id: 1,

    company: "General",

    category: "DSA",

    topic: "Arrays",

    difficulty: "Easy",

    question: "What is an array?",

    idealAnswer:
      "An array is a linear data structure that stores elements of the same data type in contiguous memory locations. Each element can be accessed using an index, making access very fast.",

    keywords: [
      "array",
      "linear",
      "contiguous memory",
      "same data type",
      "index"
    ],

    followUp: [
      "Why is array access O(1)?",
      "Difference between array and linked list?",
      "Can an array store different data types?",
      "What are the disadvantages of arrays?"
    ],

    commonMistakes: [
      "Forget contiguous memory.",
      "Don't mention indexing.",
      "No real-world example."
    ],

    memoryTrick:
      "ARRAY = Adjacent Memory + Random Access + Same Data Type.",

    interviewerNote:
      "Very common Google, Microsoft and Amazon interview question.",

    resources: [
      "Love Babbar Arrays",
      "LeetCode 1 - Two Sum",
      "LeetCode 217 - Contains Duplicate"
    ]
  },

  {
    id: 2,

    company: "General",

    category: "DSA",

    topic: "Searching",

    difficulty: "Medium",

    question: "What is Binary Search?",

    idealAnswer:
      "Binary Search is an efficient searching algorithm used on sorted arrays. It repeatedly divides the search space into two halves until the target element is found. Its time complexity is O(log n).",

    keywords: [
      "sorted array",
      "middle",
      "O(log n)",
      "divide"
    ],

    followUp: [
      "Why does Binary Search require sorting?",
      "What is lower_bound?",
      "Difference between Linear Search and Binary Search?"
    ],

    commonMistakes: [
      "Forget sorted array condition.",
      "Forget O(log n)."
    ],

    memoryTrick:
      "Binary Search = Sorted Array + Middle Element + Divide by 2.",

    interviewerNote:
      "One of the most frequently asked coding interview topics.",

    resources: [
      "Love Babbar Binary Search",
      "LeetCode 704",
      "LeetCode 35"
    ]
  },

  {
    id: 3,

    company: "General",

    category: "DSA",

    topic: "Dynamic Programming",

    difficulty: "Hard",

    question: "What is Dynamic Programming?",

    idealAnswer:
      "Dynamic Programming is an optimization technique used to solve problems with overlapping subproblems and optimal substructure by storing previously computed results to avoid repeated calculations.",

    keywords: [
      "overlapping subproblems",
      "optimal substructure",
      "memoization",
      "tabulation"
    ],

    followUp: [
      "Difference between DP and Recursion?",
      "Memoization vs Tabulation?",
      "When should we use DP?"
    ],

    commonMistakes: [
      "Cannot identify overlapping subproblems.",
      "Confuse DP with Divide and Conquer."
    ],

    memoryTrick:
      "DP = Don't Repeat Calculations.",

    interviewerNote:
      "Very important for product-based companies.",

    resources: [
      "Love Babbar DP Playlist",
      "LeetCode 70",
      "LeetCode 198"
    ]
  }
];