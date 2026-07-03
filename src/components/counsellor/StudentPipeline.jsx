import { useState } from 'react';

import StudentDetailsDrawer from './StudentDetailsDrawer';

import styles from './StudentPipeline.module.css';

const pipelineData = [
  {
    stage: 'New Lead',

    students: [
      {
        name: 'Aarav Sharma',
        country: 'Canada',
      },

      {
        name: 'Emma Watson',
        country: 'Australia',
      },
    ],
  },

  {
    stage: 'Counselling',

    students: [
      {
        name: 'John Smith',
        country: 'UK',
      },
    ],
  },

  {
    stage: 'Application',

    students: [
      {
        name: 'Sophia Lee',
        country: 'USA',
      },

      {
        name: 'Rahul Patel',
        country: 'Canada',
      },
    ],
  },
];

const StudentPipeline = () => {

  const [selectedStudent, setSelectedStudent] =
    useState(null);

  const [openDrawer, setOpenDrawer] =
    useState(false);

    console.log(openDrawer, selectedStudent);

  const handleOpenDrawer = (student) => {

    setSelectedStudent(student);

    setOpenDrawer(true);
  };

  return (

    <div className={styles.pipelineWrapper}>

      <div className={styles.header}>

        <div>

          <h2>Student Pipeline</h2>

          <p>
            Track students by process stage
          </p>

        </div>

        <button>
          + Add Student
        </button>

      </div>

      <div className={styles.pipelineBoard}>

        {pipelineData.map(
          (column, index) => (

            <div
              key={index}
              className={styles.column}
            >

              <div className={styles.columnHeader}>

                <h3>{column.stage}</h3>

                <span>
                  {column.students.length}
                </span>

              </div>

              <div className={styles.cards}>

                {column.students.map(
                  (student, idx) => (

                    <div
                      key={idx}
                      className={styles.studentCard}
                      onClick={() =>
                        handleOpenDrawer(student)
                      }
                    >

                      <div className={styles.avatar}>
                        {student.name[0]}
                      </div>

                      <div>

                        <h4>
                          {student.name}
                        </h4>

                        <p>
                          {student.country}
                        </p>

                      </div>

                    </div>
                  )
                )}

              </div>

            </div>
          )
        )}

      </div>

      <StudentDetailsDrawer
        isOpen={openDrawer}
        onClose={() =>
          setOpenDrawer(false)
        }
        student={selectedStudent}
      />

    </div>
  );
};

export default StudentPipeline;