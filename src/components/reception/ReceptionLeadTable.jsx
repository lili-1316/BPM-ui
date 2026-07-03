import { useState } from 'react';
import LeadDetailsDrawer from './LeadDetailsDrawer';
import styles from './ReceptionLeadTable.module.css';

import {
  Search,
  Eye,
  Pencil,
} from 'lucide-react';

const leads = [
  {
    id: 'LD-1021',
    name: 'Aarav Sharma',
    mobile: '+91 9876543210',
    country: 'Canada',
    type: 'Walk-in',
    counsellor: 'Neha Patel',
    coordinator: 'Riya Shah',
    status: 'Counselling',
  },

  {
    id: 'LD-1022',
    name: 'Emma Watson',
    mobile: '+91 9988776655',
    country: 'Australia',
    type: 'Fresh Lead',
    counsellor: 'Rahul Shah',
    coordinator: 'Anjali Mehta',
    status: 'Application',
  },

  {
    id: 'LD-1023',
    name: 'John Smith',
    mobile: '+91 9090909090',
    country: 'UK',
    type: 'Follow-up',
    counsellor: 'Priya Mehta',
    coordinator: 'Vikram Singh',
    status: 'Visa',
  },
];

const ReceptionLeadTable = () => {

    const [openDrawer, setOpenDrawer] =
  useState(false);

    const [selectedLead, setSelectedLead] =
    useState(null);
  return (
    <div className={styles.card}>

      <div className={styles.topBar}>

        <div className={styles.searchBox}>

          <Search size={18} />

          <input
            type="text"
            placeholder="Search leads..."
          />

        </div>

        <div className={styles.filters}>

          <select>
            <option>All Status</option>
            <option>Counselling</option>
            <option>Application</option>
            <option>Visa</option>
          </select>

          <select>
            <option>All Types</option>
            <option>Walk-in</option>
            <option>Fresh Lead</option>
            <option>Follow-up</option>
          </select>

        </div>

      </div>

      <div className={styles.tableWrapper}>

        <table>

          <thead>
            <tr>
              <th>Lead ID</th>
              <th>Student</th>
              <th>Mobile</th>
              <th>Country</th>
              <th>Lead Type</th>
              <th>Counsellor</th>
              <th>Coordinator</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {leads.map((lead, index) => (
              <tr key={index}>

                <td>{lead.id}</td>

                <td>{lead.name}</td>

                <td>{lead.mobile}</td>

                <td>
                  <span
                    className={styles.country}
                  >
                    {lead.country}
                  </span>
                </td>

                <td>{lead.type}</td>

                <td>{lead.counsellor}</td>

                <td>
                <span className={styles.coordinator}>
                    {lead.coordinator}
                </span>
                </td>

                <td>

                  <span
                    className={`
                      ${styles.status}

                      ${
                        styles[
                          lead.status
                            .toLowerCase()
                            .replace(' ', '')
                        ]
                      }
                    `}
                  >
                    {lead.status}
                  </span>

                </td>

                <td>

                  <div
                    className={styles.actions}
                  >

                    <button
                        onClick={() => {
                            setSelectedLead(lead);
                            setOpenDrawer(true);
                        }}
                        >
                        <Eye size={16} />
                    </button>

                    <button>
                      <Pencil size={16} />
                    </button>

                  </div>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      <div className={styles.footer}>

        <p>
          Showing 1-3 of 45 leads
        </p>

        <div className={styles.pagination}>

          <button>Previous</button>

          <button>Next</button>

        </div>

      </div>

            <LeadDetailsDrawer
            isOpen={openDrawer}
            onClose={() =>
                setOpenDrawer(false)
            }
            lead={selectedLead}
            />
    </div>
  );
};

export default ReceptionLeadTable;