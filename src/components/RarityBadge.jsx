import styles from "./RarityBadge.module.css";

const rarityClass = {
  Common: styles.common,
  Uncommon: styles.uncommon,
  Rare: styles.rare,
  Epic: styles.epic,
  Legendary: styles.legendary,
};

export default function RarityBadge({ rarity }) {
  if (!rarity) return null;
  return (
    <span className={`${styles.badge} ${rarityClass[rarity] ?? ""}`}>
      {rarity}
    </span>
  );
}
