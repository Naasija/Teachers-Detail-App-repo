const express = require("express");
const app = express();

app.use(express.json());

const PORT = 3000;

let teachers = [
  { id: 1, name: "Mr. Sharma", subject: "Math", experience: 10 },
  { id: 2, name: "Ms. Patel", subject: "Science", experience: 7 }
];

app.get("/", (req, res) => {
  res.send("Teachers Detail App Running");
});

app.get("/teachers", (req, res) => {
  res.status(200).json(teachers);
});

app.get("/teachers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const teacher = teachers.find(t => t.id === id);

  if (!teacher) {
    return res.status(404).json({ message: "Teacher not found" });
  }

  res.status(200).json(teacher);
});

app.post("/teachers", (req, res) => {
  const { name, subject, experience } = req.body;

  if (!name || !subject || experience === undefined) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newTeacher = {
    id: teachers.length + 1,
    name,
    subject,
    experience
  };

  teachers.push(newTeacher);
  res.status(201).json(newTeacher);
});

app.put("/teachers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const teacher = teachers.find(t => t.id === id);

  if (!teacher) {
    return res.status(404).json({ message: "Teacher not found" });
  }

  const { name, subject, experience } = req.body;

  if (name) teacher.name = name;
  if (subject) teacher.subject = subject;
  if (experience !== undefined) teacher.experience = experience;

  res.status(200).json(teacher);
});

app.delete("/teachers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = teachers.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Teacher not found" });
  }

  const deletedTeacher = teachers.splice(index, 1);
  res.status(200).json(deletedTeacher[0]);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
