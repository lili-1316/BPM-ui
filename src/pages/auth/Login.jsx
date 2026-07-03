import styles from './Login.module.css';

import {
  LockKeyhole,
  Mail,
} from 'lucide-react';

const Login = () => {
  return (
    <div className={styles.container}>

      <div className={styles.leftSection}>

        <div className={styles.overlay}>

          <img
            src="/Logo.png"
            alt="Career Craft"
            className={styles.logo}
          />

          <h1>
            Welcome to BPM CRM
          </h1>

          <p>
            Your Trusted Study Abroad
            Management Platform
          </p>

        </div>

      </div>

      <div className={styles.rightSection}>

        <div className={styles.loginCard}>

          <h2>Login</h2>

          <p>
            Sign in to continue
          </p>

          <div className={styles.inputGroup}>

            <Mail color="#ffffff" size={18} />

            <input
              type="email"
              placeholder="Enter email"
            />

          </div>

          <div className={styles.inputGroup}>

            <LockKeyhole color="#ffffff" size={18} />

            <input
              type="password"
              placeholder="Enter password"
            />

          </div>

          <button>
            Sign In
          </button>

          <span>
            Powered by Keycloak SSO
          </span>

        </div>

      </div>

    </div>
  );
};

export default Login;