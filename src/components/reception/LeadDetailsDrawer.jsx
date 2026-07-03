import styles from
  './LeadDetailsDrawer.module.css';

import {
  X,
  Phone,
  Globe,
  GraduationCap,
  User,
} from 'lucide-react';

const LeadDetailsDrawer = ({
  isOpen,
  onClose,
  lead,
}) => {

  if (!isOpen || !lead) return null;

  return (
  <div
    className={styles.overlay}
    onClick={onClose}
  >

    <div
      className={styles.modal}
      onClick={(e) =>
        e.stopPropagation()
      }
    >

      <div className={styles.header}>

        <div>
          <h2>{lead.name}</h2>
          <p>{lead.id}</p>
        </div>

        <button
          className={styles.closeBtn}
          onClick={onClose}
        >
          <X size={20} />
        </button>

      </div>

      <div className={styles.status}>
        {lead.status}
      </div>

      <div className={styles.section}>

        <h3>Student Details</h3>

        <div className={styles.infoGrid}>

          <div className={styles.infoCard}>
            <span>Mobile</span>
            <strong>{lead.mobile}</strong>
          </div>

          <div className={styles.infoCard}>
            <span>Country</span>
            <strong>{lead.country}</strong>
          </div>

          <div className={styles.infoCard}>
            <span>Intake</span>
            <strong>Sep 2027</strong>
          </div>

          <div className={styles.infoCard}>
            <span>Counsellor</span>
            <strong>{lead.counsellor}</strong>
          </div>

          <div className={styles.infoCard}>
            <span>Coordinator</span>
            <strong>{lead.coordinator}</strong>
          </div>

        </div>

      </div>

      <div className={styles.section}>

        <h3>Lead Timeline</h3>

        <div className={styles.timeline}>

          <div className={styles.timelineItem}>
            <strong>
              Lead Created
            </strong>

            <p>
              Reception registered
              walk-in inquiry
            </p>
          </div>

          <div className={styles.timelineItem}>
            <strong>
              Counselling Assigned
            </strong>

            <p>
              Assigned to counsellor
              for consultation
            </p>
          </div>

          <div className={styles.timelineItem}>
            <strong>
              Documents Pending
            </strong>

            <p>
              Awaiting IELTS and
              passport copy
            </p>
          </div>

        </div>

      </div>

      <div className={styles.section}>

        <h3>Reception Notes</h3>

        <div className={styles.notes}>

          Student interested in
          Canada PG Diploma.
          Requires education loan
          guidance.

        </div>

      </div>

    </div>

  </div>
  );
};

export default LeadDetailsDrawer;