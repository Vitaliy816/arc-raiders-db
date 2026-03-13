import { Link } from "react-router-dom";
import styles from "./Home.module.css";

const FEATURES = [
  {
    to: "/items",
    icon: "🎒",
    title: "Item Database",
    desc: "Browse all items in ARC Raiders — weapons, armor, materials, consumables and more. Filter by type or rarity.",
  },
  {
    to: "/quests",
    icon: "📋",
    title: "Quest Database",
    desc: "Explore all quests from every trader. See objectives, required items to hand in, and what you get as rewards.",
  },
  {
    to: "/arcs",
    icon: "⚡",
    title: "ARCs",
    desc: "Browse ARC activities and missions found in the game world with their associated loot.",
  },
  {
    to: "/traders",
    icon: "🛒",
    title: "Trader Inventories",
    desc: "See what each trader stocks, their prices, and the items they sell in their shops.",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>Powered by MetaForge API</div>
          <h1 className={styles.heading}>
            ARC Raiders
            <br />
            <span className={styles.accent}>Game Database</span>
          </h1>
          <p className={styles.sub}>
            Your comprehensive reference for items, quests, and traders in ARC
            Raiders. Search, filter, and discover everything the game has to
            offer.
          </p>
          <div className={styles.ctas}>
            <Link to="/items" className={styles.ctaPrimary}>
              Browse Items →
            </Link>
            <Link to="/quests" className={styles.ctaSecondary}>
              View Quests
            </Link>
          </div>
        </div>
        <div className={styles.heroImage}>
          <img
            src="https://cdn.metaforge.app/games/arcRaiders.png"
            alt="ARC Raiders"
            className={styles.gameIcon}
          />
        </div>
      </div>

      <div className={styles.features}>
        {FEATURES.map((f) => (
          <Link key={f.to} to={f.to} className={styles.featureCard}>
            <span className={styles.featureIcon}>{f.icon}</span>
            <h3 className={styles.featureTitle}>{f.title}</h3>
            <p className={styles.featureDesc}>{f.desc}</p>
          </Link>
        ))}
      </div>

      <div className={styles.attribution}>
        <p>
          Data provided by{" "}
          <a
            href="https://metaforge.app/arc-raiders"
            target="_blank"
            rel="noopener noreferrer"
          >
            MetaForge
          </a>
          . Data is community-maintained and not provided by Embark Studios.
        </p>
      </div>
    </div>
  );
}
