import { UserCog } from "lucide-react";
import styles from "./StudentTable.module.css";
import { useState } from "react";
import StudentDetailsDrawer from "./StudentDetailsDrawer";

const students = [
  {
    id: "ST001",
    name: "Aarav Sharma",
    country: "Canada",
    university: "University of Toronto",
    intake: "Sep 2027",
    stage: "Application"
  },
  {
    id: "ST002",
    name: "Emma Watson",
    country: "Australia",
    university: "Monash University",
    intake: "Feb 2027",
    stage: "Visa"
  },
  {
    id: "ST003",
    name: "John Smith",
    country: "United Kingdom",
    university: "University of Leeds",
    intake: "Jan 2027",
    stage: "Offer Letter"
  },
  {
    id: "ST004",
    name: "Sophia Lee",
    country: "Ireland",
    university: "University College Dublin",
    intake: "Sep 2027",
    stage: "Counselling"
  }
];

const StudentTable = () => {

    const [selectedStudent, setSelectedStudent] = useState(null);

  return (

    <div className={styles.tableCard}>

      <table className={styles.table}>

        <thead>

          <tr>

            <th>Student</th>
            <th>Country</th>
            <th>University</th>
            <th>Intake</th>
            <th>Stage</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {students.map(student => (

            <tr key={student.id}>

              <td>

                <div className={styles.student}>

                  <div className={styles.avatar}>
                    {student.name.charAt(0)}
                  </div>

                  <div>

                    <h4>{student.name}</h4>

                    <span>{student.id}</span>

                  </div>

                </div>

              </td>

              <td>{student.country}</td>

              <td>{student.university}</td>

              <td>{student.intake}</td>

              <td>

                <span
                className={`${styles.badge} ${
                    styles[
                    student.stage
                        .replace(/\s+/g, "")
                        .replace("-", "")
                    ]
                }`}
                >
                {student.stage}
                </span>

              </td>

              <td>

                <button
                className={styles.manageBtn}
                onClick={() => setSelectedStudent(student)}>

                  <UserCog size={16} />

                  Manage

                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <StudentDetailsDrawer
        open={!!selectedStudent}
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
    />

    </div>

  );

};

export default StudentTable;