import styles from './SearchOverlay.module.css';

import {
  Search,
  User,
  Building2,
  FileText,
} from 'lucide-react';

const results = [
  {
    icon: <User size={18} />,
    title: 'Emma Watson',
    type: 'Student',
  },

  {
    icon: <Building2 size={18} />,
    title: 'University of Toronto',
    type: 'University',
  },

  {
    icon: <FileText size={18} />,
    title: 'Visa Application',
    type: 'Application',
  },
];

const SearchOverlay = ({
  isOpen,
  onClose,
}) => {

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>

      <div className={styles.searchBox}>

        <div className={styles.searchInput}>

          <Search size={20} />

          <input
            type="text"
            placeholder="Search students, universities..."
            autoFocus
          />

        </div>

        <div className={styles.results}>

          {results.map((item, index) => (
            <div
              key={index}
              className={styles.resultItem}
            >

              <div className={styles.left}>

                {item.icon}

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.type}</p>
                </div>

              </div>

            </div>
          ))}

        </div>

        <button
          className={styles.closeBtn}
          onClick={onClose}
        >
          Close
        </button>

      </div>

    </div>
  );
};

export default SearchOverlay;