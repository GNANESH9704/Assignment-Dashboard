export const assignments = [
  {
    id: 1,
    title: "Research Paper on AI Ethics",
    course: "Computer Science",
    dueDate: "2024-02-15",
    priority: "high",
    status: "in-progress",
    progress: 65,
    description: "Write a 10-page research paper discussing the ethical implications of artificial intelligence in modern society. Include case studies and future predictions.",
    tags: ["Research", "Writing", "Analysis"],
    createdAt: "2024-01-20",
    estimatedHours: 12
  },
  {
    id: 2,
    title: "Linear Algebra Problems",
    course: "Mathematics",
    dueDate: "2024-02-20",
    priority: "medium",
    status: "not-started",
    progress: 0,
    description: "Solve problems from chapters 3 and 4 of the textbook. Show all working and provide detailed solutions.",
    tags: ["Calculations", "Theory"],
    createdAt: "2024-01-25",
    estimatedHours: 6
  },
  {
    id: 3,
    title: "Shakespeare Analysis - Hamlet",
    course: "Literature",
    dueDate: "2024-02-10",
    priority: "high",
    status: "completed",
    progress: 100,
    description: "Analyze the themes in Hamlet and write a 5-page essay focusing on character development and tragic elements.",
    tags: ["Analysis", "Writing", "Classics"],
    createdAt: "2024-01-15",
    completedAt: "2024-02-08",
    estimatedHours: 8
  },
  {
    id: 4,
    title: "Chemistry Lab Report - Experiment #5",
    course: "Chemistry",
    dueDate: "2024-02-18",
    priority: "medium",
    status: "in-progress",
    progress: 30,
    description: "Complete lab report for experiment #5 on chemical reactions. Include methodology, results, and conclusions.",
    tags: ["Lab", "Report", "Analysis"],
    createdAt: "2024-01-28",
    estimatedHours: 5
  },
  {
    id: 5,
    title: "Industrial Revolution Presentation",
    course: "History",
    dueDate: "2024-02-25",
    priority: "low",
    status: "not-started",
    progress: 0,
    description: "Prepare a presentation on the Industrial Revolution with slides and speaker notes.",
    tags: ["Presentation", "Research"],
    createdAt: "2024-02-01",
    estimatedHours: 10
  }
];

export const courses = [
  "Computer Science",
  "Mathematics",
  "Literature",
  "Chemistry",
  "History",
  "Physics",
  "Biology",
  "Economics",
  "Psychology"
];

export const priorities = [
  { value: "low", label: "Low", color: "bg-green-100 text-green-800", badgeColor: "bg-green-500" },
  { value: "medium", label: "Medium", color: "bg-yellow-100 text-yellow-800", badgeColor: "bg-yellow-500" },
  { value: "high", label: "High", color: "bg-red-100 text-red-800", badgeColor: "bg-red-500" }
];