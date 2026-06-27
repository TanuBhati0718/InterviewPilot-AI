const subjectTopics = {
  DSA: {
    Easy: [
      "What is an array?",
      "What is a linked list?",
      "What is stack?",
      "What is queue?",
      "What is binary search?",
      "What is linear search?",
      "What is recursion?",
      "What is time complexity?",
      "What is space complexity?",
      "What is hashing?",
    ],
    Medium: [
      "Explain sliding window technique with an example.",
      "Explain two pointer technique.",
      "Explain BFS and DFS difference.",
      "Explain merge sort with time complexity.",
      "Explain quick sort with time complexity.",
      "Explain heap data structure.",
      "Explain tree traversal techniques.",
      "Explain dynamic programming basics.",
      "Explain hashing collision.",
      "Explain graph representation.",
    ],
    Hard: [
      "Explain LRU Cache design.",
      "Explain Dijkstra algorithm.",
      "Explain topological sorting.",
      "Explain Union Find with path compression.",
      "Explain trie and its use cases.",
      "Explain Kadane algorithm.",
      "Explain cycle detection in graph.",
      "Explain minimum spanning tree.",
      "Explain longest increasing subsequence.",
      "Explain backtracking with N-Queen.",
    ],
  },

  HR: {
    Easy: [
      "Tell me about yourself.",
      "What are your strengths?",
      "What are your weaknesses?",
      "Why should we hire you?",
      "Why do you want this role?",
      "What are your career goals?",
      "Tell me about your project.",
      "What motivates you?",
      "How do you handle pressure?",
      "Why do you want to join this company?",
    ],
    Medium: [
      "Describe a challenge you faced and how you handled it.",
      "Tell me about a time you worked in a team.",
      "Describe a time you learned from failure.",
      "How do you manage deadlines?",
      "How do you handle feedback?",
      "Explain a difficult decision you made.",
      "Tell me about a time you showed leadership.",
      "How do you resolve conflicts?",
      "What makes you different from other candidates?",
      "Describe your internship preparation journey.",
    ],
    Hard: [
      "Why should we select you over a more experienced candidate?",
      "Tell me about a conflict with a teammate and how you solved it.",
      "What would you do if your manager rejects your idea?",
      "Describe your biggest failure and what you learned.",
      "Where do you see yourself in five years?",
      "How would you handle an unclear task?",
      "How do you deal with criticism?",
      "What if you are assigned work outside your comfort zone?",
      "How would you handle multiple urgent tasks?",
      "Why do you deserve this internship?",
    ],
  },

  DBMS: {
    Easy: [
      "What is DBMS?",
      "What is SQL?",
      "What is a primary key?",
      "What is a foreign key?",
      "What is a table?",
      "What is a database?",
      "What is a record?",
      "What is a query?",
      "What is a schema?",
      "What is data redundancy?",
    ],
    Medium: [
      "Explain normalization.",
      "Explain different types of joins.",
      "Explain ACID properties.",
      "Difference between primary key and unique key.",
      "Difference between SQL and NoSQL.",
      "What is indexing in DBMS?",
      "What is a transaction?",
      "What is a view?",
      "What is ER model?",
      "What is denormalization?",
    ],
    Hard: [
      "How does indexing improve query performance?",
      "Explain transaction isolation levels.",
      "Explain deadlock in DBMS.",
      "How would you optimize a slow SQL query?",
      "Explain normalization anomalies.",
      "Explain clustered and non-clustered indexes.",
      "Explain database locking.",
      "Explain CAP theorem basics.",
      "Explain stored procedure vs function.",
      "Explain query execution plan.",
    ],
  },

  OS: {
    Easy: [
      "What is an operating system?",
      "What is a process?",
      "What is a thread?",
      "What is RAM?",
      "What is CPU scheduling?",
      "What is memory management?",
      "What is file system?",
      "What is kernel?",
      "What is context switching?",
      "What is multitasking?",
    ],
    Medium: [
      "Difference between process and thread.",
      "Explain deadlock.",
      "Explain paging.",
      "Explain segmentation.",
      "Explain semaphore.",
      "Explain mutex.",
      "Explain virtual memory.",
      "Explain process scheduling.",
      "Explain round robin scheduling.",
      "Explain producer consumer problem.",
    ],
    Hard: [
      "Explain deadlock prevention and avoidance.",
      "Explain page replacement algorithms.",
      "Explain thrashing.",
      "Explain race condition.",
      "Explain critical section problem.",
      "Explain starvation and aging.",
      "Explain memory fragmentation.",
      "Explain demand paging.",
      "Explain synchronization in OS.",
      "Explain banker algorithm.",
    ],
  },
};
function getSmartAnswer(question, category) {
  const q = question.toLowerCase();

  if (q.includes("queue")) {
    return "A queue is a linear data structure that follows FIFO, which means First In First Out. The element inserted first is removed first. Common operations are enqueue and dequeue. Example: people standing in a ticket line.";
  }

  if (q.includes("stack")) {
    return "A stack is a linear data structure that follows LIFO, which means Last In First Out. The last inserted element is removed first. Common operations are push and pop. Example: a stack of plates.";
  }

  if (q.includes("array")) {
    return "An array is a linear data structure that stores elements of the same data type in contiguous memory locations. Elements are accessed using an index, so access is fast with O(1) time complexity.";
  }

  if (q.includes("linked list")) {
    return "A linked list is a linear data structure made of nodes, where each node stores data and a pointer/reference to the next node. It allows dynamic memory allocation but access is sequential.";
  }

  if (q.includes("binary search")) {
    return "Binary search is an efficient searching algorithm used on sorted data. It repeatedly divides the search space into half until the target is found. Its time complexity is O(log n).";
  }

  if (q.includes("deadlock")) {
    return "Deadlock is a situation where processes wait for resources held by each other and none can proceed. Deadlock prevention avoids at least one necessary condition, while avoidance checks safe resource allocation, such as Banker’s Algorithm.";
  }

 return `For "${question}", start with a clear definition, then explain the main concept in 2-3 points, mention why it is important in ${category}, and finish with one short example. A good interview answer should be simple, structured, and practical.`;
}

export function fallbackQuestions(company, category, difficulty, count) {
  const bank = subjectTopics[category] || subjectTopics.DSA;
  const levelQuestions = bank[difficulty] || bank.Easy;

  return Array.from({ length: count }, (_, index) => {
    const questionText = levelQuestions[index % levelQuestions.length];

    return {
      company,
      category,
      difficulty,
      question: questionText,
      idealAnswer: getSmartAnswer(questionText, category),
      keywords: questionText
        .replace(/[?.]/g, "")
        .split(" ")
        .filter((word) => word.length > 3)
        .slice(0, 4),
      source: "Curated Bank",
    };
  });
}