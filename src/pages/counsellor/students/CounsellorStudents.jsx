import MainLayout from '../../../layouts/MainLayout';
import { useNavigate } from 'react-router-dom';
import {  Search, UserCog } from 'lucide-react';

import styles from
'./CounsellorStudents.module.css';

const students = [
  {
    id: 'ST001',
    name: 'Aarav Sharma',
    country: 'Canada',
    stage: 'Application',
  },

  {
    id: 'ST002',
    name: 'Emma Watson',
    country: 'Australia',
    stage: 'Visa',
  },

  {
    id: 'ST003',
    name: 'John Smith',
    country: 'UK',
    stage: 'Offer Letter',
  },
];

const CounsellorStudents = () => {

  
const navigate = useNavigate();

  return (
    <MainLayout role="counsellor">

      <div className={styles.page}>

        <div className={styles.topSection}>

          <div>

            <h1>My Students</h1>

            <p>
              Assigned students for counselling
            </p>

          </div>

          <button className={styles.addBtn}>
            + Add Notes
          </button>

        </div>

        <div className={styles.filters}>

          <div className={styles.searchBox}>

            <Search size={18} />

            <input
              type="text"
              placeholder="Search students..."
            />

          </div>

          <select>
            <option>
              All Stages
            </option>

            <option>
              Application
            </option>

            <option>
              Visa
            </option>
          </select>

        </div>

        <div className={styles.tableCard}>

          <div className={styles.tableWrapper}>

            <table>

              <thead>

                <tr>

                  <th>Student</th>

                  <th>Country</th>

                  <th>Stage</th>

                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {students.map(
                  (student, index) => (
                    <tr key={student.id}>

                      <td>

                        <div
                          className={
                            styles.studentInfo
                          }
                        >

                          <div
                            className={
                              styles.avatar
                            }
                          >
                            {student.name[0]}
                          </div>

                        <div>
                            <strong>
                              {student.name}
                            </strong>

                            <p>
                              {student.id}
                            </p>

                          </div>

                        </div>

                      </td>

                      <td>
                        {student.country}
                      </td>

                      <td>

                        <span
                          className={
                            styles.stage
                          }
                        >
                          {student.stage}
                        </span>

                      </td>

                      <td>

                        <button
                          className={styles.manageBtn}
                          title={`Manage ${student.name}`}
                          onClick={() =>
                            navigate(`/counsellor/students/profile/${student.id}`)
                          }
                        >
                          <UserCog size={16} />
                          Manage Student
                        </button>

                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </MainLayout>
  );
};

export default CounsellorStudents;