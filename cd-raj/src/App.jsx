 import React, { useEffect, useState } from "react";
 import "./App.css";

function StudentAttendance() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/students") // local API (public folder)
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error("Error fetching student data:", err));
  }, []);

  const toggleAttendance = (id) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id
          ? {
              ...student,
              attendance: student.attendance === "Present" ? "Absent" : "Present",
            }
          : student
      )
    );
  };

  return (
    <div>
    <center>
      <h2>🎓 Student Attendance Management</h2>
       
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Attendance</th>
            <th>Toggle</th>
          </tr>
        </thead>
        <tbody>
          {students.map((stu) => (
            <tr key={stu.id}>
              <td>{stu.rollNo}</td>
              <td>{stu.name}</td>
              <td>{stu.attendance}</td>
              <td>
                <button onClick={() => toggleAttendance(stu.id)}>
                  Mark {stu.attendance === "Present" ? "Absent" : "Present"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </center>
    </div>
  );
}

export default StudentAttendance;
