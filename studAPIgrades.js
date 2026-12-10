
const express = require("express");

const app = express();
const PORT = 3000;

// Sample student data with grades
const students = [
  { id: 1, name: "John Davis", course: "BSIT", year: 2, grade: 89 },
  { id: 2, name: "Anna Davis", course: "BSIT", year: 4, grade: 95 },
  { id: 3, name: "Smith Will", course: "BSIT", year: 1, grade: 82 },
  { id: 4, name: "Sarah Cruz", course: "BSN", year: 2, grade: 91 },
  { id: 5, name: "Maria Santos", course: "BSN", year: 3, grade: 97 },
];

// Home endpoint
app.get("/", (req, res) => {
  res.send("Welcome to the Student API");
});

// Get students, filter by course/year,
// and sort by grade from highest to lowest
app.get("/students", (req, res) => {
  const course = req.query.course;
  const year = req.query.year;
  const sort = req.query.sort;

  let filteredStudents = students;

  // Filter by course
  if (course) {
    filteredStudents = filteredStudents.filter((s) => s.course === course.toUpperCase());
  }

  // Filter by year
  if (year) {
    filteredStudents = filteredStudents.filter((s) => s.year === Number(year));
  }

  // Sort by grade: highest to lowest
  if (sort === "grade") {
    filteredStudents = [...filteredStudents].sort(
      (a, b) => b.grade - a.grade
    );
  }

  res.json(filteredStudents);
});


//http://localhost:3000/students?course=BSIT&year=2

app.get("/students", (req, res) => {
  const course = req.query.course;
  const year = req.query.year;
  const name = req.query.name;

  let filteredStudents = students;

  // Filter by course
  if (course) {
    filteredStudents = filteredStudents.filter(
      (s) => s.course === course.toUpperCase()
    );
  }

  // Filter by year
  if (year) {
    filteredStudents = filteredStudents.filter(
      (s) => s.year === Number(year)
    );
  }

  // Filter by name
  if (name) {
    filteredStudents = filteredStudents.filter(
      (s) => s.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  res.json(filteredStudents);
});


// Get a specific student
app.get("/students/:id", (req, res) => {
  const studentId = Number(req.params.id);

  const student = students.find(
    (s) => s.id === studentId
  );

  if (!student) {
    return res.status(404).json({
      error: "Student not found",
    });
  }

  res.json(student);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
