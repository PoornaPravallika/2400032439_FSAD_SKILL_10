import React, { useState } from "react";
import "./StudentManager.css";

const StudentManager = () => {

  // Initial students array
  const initialStudents = [
    { id: 1, name: "Pravallika", course: "CS" },
    { id: 2, name: "Rahul", course: "IT" },
    { id: 3, name: "Ananya", course: "ECE" },
    { id: 4, name: "Karthik", course: "ME" },
    { id: 5, name: "Sneha", course: "EE" }
  ];

  // State for students array
  const [students, setStudents] = useState(initialStudents);

  // State for new student inputs
  const [newStudent, setNewStudent] = useState({ id: "", name: "", course: "" });

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewStudent({ ...newStudent, [name]: value });
  };

  // Add student
  const addStudent = () => {
    if (newStudent.id && newStudent.name && newStudent.course) {
      setStudents([...students, newStudent]);
      setNewStudent({ id: "", name: "", course: "" }); // clear inputs
    }
  };

  // Delete student
  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  return (
    <div className="container">
      <h2>Student Manager</h2>

      <div className="input-section">
        <input
          type="number"
          name="id"
          placeholder="ID"
          value={newStudent.id}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newStudent.name}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={newStudent.course}
          onChange={handleInputChange}
        />
        <button onClick={addStudent}>Add Student</button>
      </div>

      {students.length === 0 ? (
        <p>No students available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Course</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>
                  <button onClick={() => deleteStudent(student.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentManager;