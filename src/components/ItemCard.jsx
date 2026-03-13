import { Link } from "react-router-dom";
import RarityBadge from "./RarityBadge";
import styles from "./ItemCard.module.css";

export default function ItemCard({ item }) {
  const rarityClass = item.rarity?.toLowerCase() ?? "common";
  return (
    <Link
      to={`/items/${item.id}`}
      className={`${styles.card} ${styles[rarityClass]}`}
    >
      <div className={styles.iconWrap}>
        {item.icon ? (
          <img
            src={item.icon}
            alt={item.name}
            className={styles.icon}
            loading="lazy"
          />
        ) : (
          <div className={styles.iconPlaceholder}>?</div>
        )}
      </div>
      <div className={styles.info}>
        <div className={styles.name}>{item.name}</div>
        <div className={styles.meta}>
          <RarityBadge rarity={item.rarity} />
          {item.item_type && (
            <span className={styles.type}>{item.item_type}</span>
          )}
        </div>
        {item.value > 0 && (
          <div className={styles.value}>
            <span className={styles.coin}>₡</span> {item.value.toLocaleString()}
          </div>
        )}
      </div>
    </Link>
  );
}
