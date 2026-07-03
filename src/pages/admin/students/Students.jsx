import MainLayout from '../../../layouts/MainLayout';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Modal from '../../../components/common/Modal';
import styles from './Students.module.css';

const studentData = [
  {
    id: 'STU001',
    name: 'John Carter',
    country: 'Canada',
    status: 'Application Submitted',
  },
  {
    id: 'STU002',
    name: 'Emma Watson',
    country: 'UK',
    status: 'Visa Approved',
  },
  {
    id: 'STU003',
    name: 'Aarav Sharma',
    country: 'Australia',
    status: 'Interview Pending',
  },
  {
    id: 'STU004',
    name: 'Sophia Lee',
    country: 'USA',
    status: 'Offer Letter Received',
  },
];

const Students = () => {
    const navigate = useNavigate();
    const [openModal, setOpenModal] = useState(false);
  return (
    <MainLayout>
      <div className={styles.studentsPage}>

        <div className={styles.pageHeader}>
          <div>
            <h1>Student Management</h1>

            <p>
              Manage all study abroad students.
            </p>
          </div>

         <button
            className={styles.addButton}
            onClick={() => setOpenModal(true)}
            >
            + Add Student
        </button>
        </div>

        <div className={styles.tableContainer}>

            <div className={styles.filterBar}>

            <input
                type="text"
                placeholder="Search student..."
                className={styles.searchInput}
            />

            <select className={styles.filterSelect}>
                <option>All Status</option>
                <option>Visa Approved</option>
                <option>Interview Pending</option>
                <option>Offer Letter</option>
            </select>

            </div>
          <table>

            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Destination</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {studentData.map((student, index) => (
                <tr key={index}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.country}</td>

                  <td>
                    <span className={styles.statusBadge}>
                      {student.status}
                    </span>
                  </td>

                  <td>
                    <button
                        className={styles.viewBtn}
                        onClick={() => navigate('/students/profile')}
                        >
                        View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
          <Modal
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
                >

                <div className={styles.modalContent}>

                    <h2>Add New Student</h2>

                    <div className={styles.formGrid}>

                    <input
                        type="text"
                        placeholder="Student Name"
                    />

                    <input
                        type="email"
                        placeholder="Email Address"
                    />

                    <input
                        type="text"
                        placeholder="Phone Number"
                    />

                    <select>
                        <option>Select Destination</option>
                        <option>Canada</option>
                        <option>UK</option>
                        <option>Australia</option>
                    </select>

                    </div>

                    <button className={styles.submitBtn}>
                    Save Student
                    </button>

                </div>

                </Modal>
        </div>

      </div>
    </MainLayout>
  );
};

export default Students;