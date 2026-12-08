const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const connectDB = require("./src/config/db");
const User = require("./src/models/User");
const Course = require("./src/models/Course");
const Enrollment = require("./src/models/Enrollment");
const QuizSubmission = require("./src/models/QuizSubmission");
const AssignmentSubmission = require("./src/models/AssignmentSubmission");

const seedDatabase = async () => {
  try {
    console.log("Connecting to Database...");
    await connectDB();

    console.log("Clearing existing data...");
    await User.deleteMany({});
    await Course.deleteMany({});
    await Enrollment.deleteMany({});
    await QuizSubmission.deleteMany({});
    await AssignmentSubmission.deleteMany({});

    console.log("Seeding Users...");
    const hashedPassword = await bcrypt.hash("admin123", 10);
    const studentPassword = await bcrypt.hash("student123", 10);

    const adminUser = await User.create({
      name: "Super Admin",
      email: process.env.ADMIN_EMAIL || "admin@coursemaster.com",
      passwordHash: hashedPassword,
      role: "admin",
    });

    const student1 = await User.create({
      name: "Rahim Chowdhury",
      email: "student@coursemaster.com",
      passwordHash: studentPassword,
      role: "student",
    });

    const student2 = await User.create({
      name: "Tamim Hasan",
      email: "tamim@gmail.com",
      passwordHash: studentPassword,
      role: "student",
    });

    const student3 = await User.create({
      name: "Sumaiya Akter",
      email: "sumaiya@gmail.com",
      passwordHash: studentPassword,
      role: "student",
    });

    console.log("Seeding Courses...");
    const course1 = await Course.create({
      title: "Complete Web Development Masterclass with Next.js & React 19",
      description:
        "Master modern web development from HTML/CSS to advanced React 19, Next.js App Router, Express, and MongoDB. Includes hands-on real-world projects, live classes, quizzes, and code reviews.",
      instructorName: "Jhankar Mahbub",
      price: 5000,
      category: "Web Development",
      tags: ["React", "Next.js", "JavaScript", "Fullstack", "Node.js"],
      batches: [
        { name: "Batch 1 (Spring 2026)", startDate: new Date("2026-01-10") },
        { name: "Batch 2 (Summer 2026)", startDate: new Date("2026-06-01") },
      ],
      syllabus: [
        {
          title: "Module 1: Modern HTML, CSS & Responsive Design",
          lessons: [
            {
              title: "Lesson 1: Introduction to HTML5 & Semantic Elements",
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              liveClassLink: "https://meet.google.com/abc-defg-hij",
              liveClassDate: new Date("2026-04-15T18:00:00.000Z"),
              quiz: [
                {
                  question: "Which HTML5 tag is used to specify a header for a document or section?",
                  options: ["<section>", "<header>", "<head>", "<top>"],
                  correctIndex: 1,
                },
                {
                  question: "What is the correct HTML element for inserting a line break?",
                  options: ["<break>", "<lb>", "<br>", "<line>"],
                  correctIndex: 2,
                },
              ],
            },
            {
              title: "Lesson 2: Flexbox & Grid Layouts Deep Dive",
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              assignmentPrompt:
                "Build a fully responsive pricing card layout using CSS Flexbox and Grid. Submit your GitHub repository URL or live link.",
            },
          ],
        },
        {
          title: "Module 2: React 19 & State Management",
          lessons: [
            {
              title: "Lesson 1: React 19 Components, Props & Hooks",
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              quiz: [
                {
                  question: "Which hook is used for handling side effects in React?",
                  options: ["useState", "useMemo", "useEffect", "useCallback"],
                  correctIndex: 2,
                },
              ],
            },
            {
              title: "Lesson 2: Redux Toolkit & Global State",
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              assignmentPrompt:
                "Implement a persistent shopping cart using Redux Toolkit and LocalStorage. Submit your code repo link.",
            },
          ],
        },
      ],
    });

    const course2 = await Course.create({
      title: "Python for Data Science & Machine Learning",
      description:
        "Learn Python programming, NumPy, Pandas, Matplotlib, and Scikit-Learn to solve real-world data science problems and build predictive machine learning models.",
      instructorName: "Dr. Anisul Islam",
      price: 4500,
      category: "Data Science",
      tags: ["Python", "Machine Learning", "Data Science", "Pandas", "AI"],
      batches: [
        { name: "Batch 1 (2026)", startDate: new Date("2026-02-01") },
      ],
      syllabus: [
        {
          title: "Module 1: Python Fundamentals & Data Structures",
          lessons: [
            {
              title: "Lesson 1: Lists, Dictionaries, and Control Flow",
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              quiz: [
                {
                  question: "How do you define a function in Python?",
                  options: ["func myFunc():", "def myFunc():", "function myFunc()", "define myFunc():"],
                  correctIndex: 1,
                },
              ],
            },
            {
              title: "Lesson 2: Exploratory Data Analysis with Pandas",
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              assignmentPrompt:
                "Analyze the provided CSV dataset using Pandas and generate summary statistics and charts.",
            },
          ],
        },
      ],
    });

    const course3 = await Course.create({
      title: "Cross-Platform Mobile Development with Flutter & Dart",
      description:
        "Build beautiful, high-performance native iOS and Android apps using Flutter framework and Dart programming language.",
      instructorName: "Sumit Saha",
      price: 4000,
      category: "Mobile App",
      tags: ["Flutter", "Dart", "Mobile", "Android", "iOS"],
      batches: [
        { name: "Batch 1 (2026)", startDate: new Date("2026-03-01") },
      ],
      syllabus: [
        {
          title: "Module 1: Flutter Basics & Widget Tree",
          lessons: [
            {
              title: "Lesson 1: Stateless vs Stateful Widgets",
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              quiz: [
                {
                  question: "Which widget is immutable in Flutter?",
                  options: ["StatefulWidget", "StatelessWidget", "InheritedWidget", "DynamicWidget"],
                  correctIndex: 1,
                },
              ],
            },
          ],
        },
      ],
    });

    const course4 = await Course.create({
      title: "Backend Engineering with Node.js, Express & REST APIs",
      description:
        "Build scalable server-side applications with Node.js, Express, JWT authentication, Zod validation, and MongoDB aggregation.",
      instructorName: "Md Jubair Hossain",
      price: 3800,
      category: "Backend Development",
      tags: ["Node.js", "Express", "MongoDB", "Backend", "API"],
      batches: [
        { name: "Batch 1 (2026)", startDate: new Date("2026-05-10") },
        { name: "Batch 2 (2026)", startDate: new Date("2026-08-15") },
      ],
      syllabus: [
        {
          title: "Module 1: Express Routing, Auth & Validation",
          lessons: [
            {
              title: "Lesson 1: RESTful APIs & Status Codes",
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              quiz: [
                {
                  question: "Which HTTP method is standard for partial resource updates?",
                  options: ["GET", "PATCH", "HEAD", "TRACE"],
                  correctIndex: 1,
                },
              ],
            },
            {
              title: "Lesson 2: JWT Middleware & Protected Routes",
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              assignmentPrompt:
                "Implement role-based middleware in Express and submit your GitHub repository link.",
            },
          ],
        },
      ],
    });

    const course5 = await Course.create({
      title: "TypeScript & Full-Stack Architecture for Modern Apps",
      description:
        "Write type-safe frontend and backend code with TypeScript, clean service layers, error handling, and modular architecture.",
      instructorName: "Saimon Hossain",
      price: 4200,
      category: "Web Development",
      tags: ["TypeScript", "React", "Node.js", "Architecture", "Fullstack"],
      batches: [
        { name: "Batch 1 (2026)", startDate: new Date("2026-07-01") },
      ],
      syllabus: [
        {
          title: "Module 1: Type System, Interfaces & Generics",
          lessons: [
            {
              title: "Lesson 1: Union Types, Narrowing & Interfaces",
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              quiz: [
                {
                  question: "What does TypeScript compile down to for browser/Node execution?",
                  options: ["WebAssembly", "JavaScript", "Bytecode", "JSON"],
                  correctIndex: 1,
                },
              ],
            },
          ],
        },
      ],
    });

    const course6 = await Course.create({
      title: "SQL, Data Warehousing & BI Analytics Practical",
      description:
        "Master relational schemas, complex joins, window functions, query optimization, and analytical reporting for data-driven decisions.",
      instructorName: "Mohiuddin",
      price: 3500,
      category: "Data Science",
      tags: ["SQL", "Data Analytics", "Database", "BI", "Data Science"],
      batches: [
        { name: "Batch 1 (2026)", startDate: new Date("2026-09-01") },
      ],
      syllabus: [
        {
          title: "Module 1: Joins, Grouping & Window Functions",
          lessons: [
            {
              title: "Lesson 1: Aggregations & Filtering Groups",
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              assignmentPrompt:
                "Write SQL queries for monthly revenue and top-performing categories, then share your query file link.",
            },
          ],
        },
      ],
    });

    const course7 = await Course.create({
      title: "UI/UX Design Systems & Responsive Frontend Craft",
      description:
        "Design consistent interfaces, spacing scales, accessible components, and responsive layouts with Tailwind CSS and modern design systems.",
      instructorName: "Md. Anisuzzaman Pamel",
      price: 3000,
      category: "UI/UX & Frontend",
      tags: ["UI/UX", "Tailwind CSS", "Design System", "CSS", "Frontend"],
      batches: [
        { name: "Batch 1 (2026)", startDate: new Date("2026-10-01") },
      ],
      syllabus: [
        {
          title: "Module 1: Visual Hierarchy & Responsive Grids",
          lessons: [
            {
              title: "Lesson 1: Typography, Contrast & Spacing",
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
              quiz: [
                {
                  question: "Why is sufficient text contrast important in UI design?",
                  options: [
                    "It reduces database size",
                    "It improves readability and accessibility",
                    "It replaces CSS variables",
                    "It speeds up DNS lookup",
                  ],
                  correctIndex: 1,
                },
              ],
            },
          ],
        },
      ],
    });

    console.log("Seeding Enrollments...");
    const lesson1Id = course1.syllabus[0].lessons[0]._id;

    await Enrollment.create({
      student: student1._id,
      course: course1._id,
      batchId: course1.batches[0]._id,
      progress: {
        completedLessons: [lesson1Id],
        percent: 25,
      },
    });

    await Enrollment.create({
      student: student1._id,
      course: course2._id,
      batchId: course2.batches[0]._id,
      progress: {
        completedLessons: [],
        percent: 0,
      },
    });

    await Enrollment.create({
      student: student2._id,
      course: course1._id,
      batchId: course1.batches[0]._id,
      progress: {
        completedLessons: [lesson1Id],
        percent: 25,
      },
    });

    await Enrollment.create({
      student: student3._id,
      course: course4._id,
      batchId: course4.batches[0]._id,
      progress: {
        completedLessons: [],
        percent: 0,
      },
    });

    console.log("Seeding Quiz & Assignment Submissions...");
    await QuizSubmission.create({
      student: student1._id,
      course: course1._id,
      lessonId: lesson1Id,
      answers: [1, 2],
      score: 2,
      total: 2,
      percent: 100,
    });

    const lesson2Id = course1.syllabus[0].lessons[1]._id;
    await AssignmentSubmission.create({
      student: student1._id,
      course: course1._id,
      lessonId: lesson2Id,
      answerType: "link",
      answer: "https://github.com/rahim/pricing-card-assignment",
      status: "reviewed",
      reviewer: adminUser._id,
      reviewNotes: "Great job! Responsive layout looks clean across mobile and desktop.",
      grade: 95,
    });

    console.log("Database Seeded Successfully! ✅");
    console.log("-----------------------------------------");
    console.log("Admin Account:");
    console.log(`Email: ${adminUser.email}`);
    console.log("Password: admin123");
    console.log("-----------------------------------------");
    console.log("Student Account:");
    console.log(`Email: ${student1.email}`);
    console.log("Password: student123");
    console.log("-----------------------------------------");

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seeding Error:", error);
    await mongoose.connection.close().catch(() => { });
    process.exit(1);
  }
};

seedDatabase();