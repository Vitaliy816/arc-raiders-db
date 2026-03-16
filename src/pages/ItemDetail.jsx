import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchItemById } from "../api/arcRaidersApi";
import RarityBadge from "../components/RarityBadge";
import Spinner from "../components/Spinner";
import styles from "./Detail.module.css";

export default function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchItemById(id)
      .then((res) => {
        setItem(res?.data?.[0] ?? null);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner message="Loading item…" />;
  if (error) return <div className={styles.error}>Error: {error}</div>;
  if (!item) return <div className={styles.error}>Item not found.</div>;

  return (
    <div className={styles.page}>
      <Link to="/items" className={styles.back}>
        ← Back to Items
      </Link>

      <div className={styles.card}>
        <div className={styles.iconSection}>
          {item.icon ? (
            <img src={item.icon} alt={item.name} className={styles.icon} />
          ) : (
            <div className={styles.iconPlaceholder}>?</div>
          )}
        </div>

        <div className={styles.mainInfo}>
          <div className={styles.titleRow}>
            <h1 className={styles.name}>{item.name}</h1>
            <RarityBadge rarity={item.rarity} />
          </div>

          {item.value > 0 && (
            <div className={styles.value}>₡ {item.value.toLocaleString()}</div>
          )}

          {item.description && (
            <p className={styles.desc}>{item.description}</p>
          )}
        </div>
      </div>
    </div>
  );
}
