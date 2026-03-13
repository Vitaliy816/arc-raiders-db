import { Link, NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <img
            src="https://cdn.metaforge.app/games/arcRaiders.png"
            alt="ARC Raiders"
            className={styles.logo}
          />
          <span className={styles.title}>ARC Raiders DB</span>
        </Link>
        <div className={styles.links}>
          <NavLink
            to="/items"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
          >
            Items
          </NavLink>
          <NavLink
            to="/quests"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
          >
            Quests
          </NavLink>
          <NavLink
            to="/arcs"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
          >
            ARCs
          </NavLink>
          <NavLink
            to="/traders"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
          >
            Traders
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
