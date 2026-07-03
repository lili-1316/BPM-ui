import MainLayout from '../../layouts/MainLayout';

import styles from './Universities.module.css';

import {
  Building2,
  Globe2,
  GraduationCap,
} from 'lucide-react';

const universities = [
  {
    name: 'University of Toronto',
    country: 'Canada',
    ranking: '#18',
    intake: 'September 2026',
  },

  {
    name: 'University of Melbourne',
    country: 'Australia',
    ranking: '#21',
    intake: 'July 2026',
  },

  {
    name: 'Oxford University',
    country: 'United Kingdom',
    ranking: '#4',
    intake: 'October 2026',
  },

  {
    name: 'Harvard University',
    country: 'USA',
    ranking: '#3',
    intake: 'August 2026',
  },
];

const Universities = () => {
  return (
    <MainLayout>

      <div className={styles.page}>

        <div className={styles.header}>

          <div>
            <h1>University Management</h1>

            <p>
              Manage partner universities and intakes.
            </p>
          </div>

          <button className={styles.addBtn}>
            + Add University
          </button>

        </div>

        <div className={styles.statsGrid}>

          <div className={styles.statCard}>
            <Building2 size={28} />

            <div>
              <h2>148</h2>
              <p>Partner Universities</p>
            </div>
          </div>

          <div className={styles.statCard}>
            <Globe2 size={28} />

            <div>
              <h2>12</h2>
              <p>Countries</p>
            </div>
          </div>

          <div className={styles.statCard}>
            <GraduationCap size={28} />

            <div>
              <h2>420+</h2>
              <p>Programs Available</p>
            </div>
          </div>

        </div>

        <div className={styles.cardGrid}>

          {universities.map((item, index) => (
            <div
              key={index}
              className={styles.universityCard}
            >

              <div className={styles.cardTop}>

                <div className={styles.logoBox}>
                  <Building2 size={30} />
                </div>

                <span className={styles.rank}>
                  {item.ranking}
                </span>

              </div>

              <h2>{item.name}</h2>

              <p>{item.country}</p>

              <div className={styles.intakeBox}>
                Intake: {item.intake}
              </div>

              <button>
                View Details
              </button>

            </div>
          ))}

        </div>

      </div>

    </MainLayout>
  );
};

export default Universities;