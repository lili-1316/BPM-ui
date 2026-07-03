import MainLayout from '../../../layouts/MainLayout';
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import styles from './CounsellorStudentProfile.module.css';

const CounsellorStudentProfile = () => {

  const { studentId } = useParams();

  const [note, setNote] = useState('');

  const [notes, setNotes] = useState([
    {
        date: '20 Jun 2026',
        text: 'Student interested in Business Analytics.'
    },
    {
        date: '18 Jun 2026',
        text: 'Requires scholarship guidance.'
    }
    ]);
    

    const addNote = () => {

  if (!note.trim()) return;

  setNotes([
    {
      date: new Date().toLocaleDateString(),
      text: note
    },
    ...notes
  ]);

  setNote('');
    };

    const student = {
        name: 'Aarav Sharma',
        email: 'aarav@gmail.com',
        phone: '+91 9876543210',
        country: 'Canada',
        qualification: 'B.Com',
        ielts: '7.0',
        intake: 'Sep 2027',
        university: 'University of Toronto',
        counsellor: 'Lalita Yadav',
        status: 'Application'
    };

    const [showFollowup, setShowFollowup] =
    useState(false);

    const [followups, setFollowups] =
    useState([]);
  return (
    <MainLayout role="counsellor">

      <div className={styles.page}>

        {/* Header */}
        <div className={styles.profileHeader}>

          <div className={styles.profileInfo}>

            <div className={styles.avatar}>
              {student.name.charAt(0)}
            </div>

            <div>
              <h1>{student.name}</h1>

              <p>ID: {studentId}</p>

              <span className={styles.stage}>
                {student.status}
              </span>
            </div>

          </div>

          <div className={styles.actions}>
            <button>Add Note</button>
            <button onClick={() => setShowFollowup(true)}>
                Schedule Follow-up
            </button>
          </div>

        </div>

        {/* Cards */}
        <div className={styles.grid}>

          <div className={styles.card}>
            <h3>Personal Information</h3>

            <div className={styles.infoRow}>
                <span>Email</span>
                <strong>{student.email}</strong>
                </div>

                <div className={styles.infoRow}>
                <span>Phone</span>
                <strong>{student.phone}</strong>
                </div>

                <div className={styles.infoRow}>
                <span>Country</span>
                <strong>{student.country}</strong>
                </div>
          </div>

          <div className={styles.card}>
            <h3>Academic Profile</h3>

            <div className={styles.infoRow}>
                <span>Qualification</span>
                <strong>{student.qualification}</strong>
                </div>

                <div className={styles.infoRow}>
                <span>IELTS Score</span>
                <strong>{student.ielts}</strong>
                </div>

                <div className={styles.infoRow}>
                <span>Intake</span>
                <strong>{student.intake}</strong>
                </div>
          </div>

          <div className={styles.card}>

                <h3>Application Details</h3>

                <div className={styles.infoRow}>
                    <span>University</span>
                    <strong>{student.university}</strong>
                </div>

                <div className={styles.infoRow}>
                    <span>Counsellor</span>
                    <strong>{student.counsellor}</strong>
                </div>

                <div className={styles.infoRow}>
                    <span>Status</span>
                    <strong>{student.status}</strong>
                </div>

            </div>

        </div>

        <div className={styles.card}>

            <h3>Upcoming Follow-ups</h3>

            {followups.length === 0 ? (
                <p>No follow-ups scheduled.</p>
            ) : (
                followups.map((item, index) => (
                <div
                    key={index}
                    className={styles.followupItem}
                >
                    {item}
                </div>
                ))
            )}

        </div>

        {/* Journey */}
        <div className={styles.card}>
          <h3>Application Journey</h3>

          <div className={styles.timeline}>
            <div>✓ Lead Assigned</div>
            <div>✓ Counselling Done</div>
            <div>✓ Documents Received</div>
            <div>○ Offer Letter Pending</div>
            <div>○ Visa Pending</div>
          </div>
        </div>

        {/* Notes */}
        <div className={styles.card}>

            <h3>Counsellor Notes</h3>

            <div className={styles.noteInput}>

                <textarea
                value={note}
                onChange={(e) =>
                    setNote(e.target.value)
                }
                placeholder="Add counselling note..."
                />

                <button onClick={addNote}>
                Add Note
                </button>

            </div>

            <div className={styles.notesList}>

                {notes.map((item, index) => (

                <div
                    key={index}
                    className={styles.noteCard}
                >

                    <span>{item.date}</span>

                    <p>{item.text}</p>

                </div>

                ))}

            </div>

        </div>

    <div className={styles.card}>

        <h3>Student Tasks</h3>

        <div className={styles.taskList}>

            <div>☐ Passport Copy</div>

            <div>☑ IELTS Report</div>

            <div>☐ SOP Draft</div>

            <div>☑ Academic Documents</div>

        </div>

    </div>

    <div className={styles.card}>

  <h3>Recent Activity</h3>

  <div className={styles.activityTimeline}>

    <div className={styles.activityItem}>
      ✓ Lead Assigned
    </div>

    <div className={styles.activityItem}>
      ✓ Counselling Completed
    </div>

    <div className={styles.activityItem}>
      ✓ Documents Received
    </div>

    <div className={styles.activityItem}>
      ⏳ Application Submitted
    </div>

    <div className={styles.activityItem}>
      ○ Offer Letter Pending
    </div>

  </div>

    </div>

      </div>

    </MainLayout>
  );
};

export default CounsellorStudentProfile;