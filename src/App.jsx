import React, { useState } from "react";
import StudentsHeader from "./components/StudentsHeader";
import StudentForm from "./components/StudentForm";
import Cards from "./components/Cards";

const App = () => {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rohan",
      email: "rohan@gamil.com",
      course: "React",
      fee: 5000,
      status: "Completed",
    },
    {
      id: 2,
      name: "Priya Nair",
      email: "priya@kodr.dev",
      course: "Full Stack",
      fee: 8999,
      status: "Completed",
    },
  ]);

  const [editingStudent, setEditingStudent] = useState(null);

  const addStudent = (student) => {
    setStudents((prev) => [
      ...prev,
      {
        ...student,
        id:Date.now(),
      },
    ]);
  };

  const deleteStudent = (id) => {
    setStudents((prev) => {
      prev.filter((student) => student.id !== id);
    })
  }

  const updateStudent = (updatedStudent) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === updatedStudent.id
          ? updatedStudent
          : student
      )
    );
  };

  return (
    <main className="min-h-screen bg-[#edf3f6] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <StudentsHeader students={students} />

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[340px_1fr]">
          <StudentForm
            addStudent={addStudent}
            editingStudent={editingStudent}
            setEditingStudent={setEditingStudent}
          />

          <Cards
            students={students}
            deleteStudent={deleteStudent}
            setEditingStudent={setEditingStudent}
          />
        </div>
      </div>
    </main>
  );
};

export default App;