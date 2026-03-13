import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchTraders } from "../api/arcRaidersApi";
import RarityBadge from "../components/RarityBadge";
import Spinner from "../components/Spinner";
import styles from "./Traders.module.css";

export default function Traders() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTrader, setActiveTrader] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchTraders()
      .then((res) => {
        setData(res.data);
        const traders = Object.keys(res.data ?? {});
        if (traders.length > 0) setActiveTrader(traders[0]);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner message="Loading traders…" />;
  if (error) return <div className={styles.error}>Error: {error}</div>;
  if (!data) return null;

  const traders = Object.keys(data);
  const items = (data[activeTrader] ?? []).filter(
    (item) => !search || item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Trader Inventories</h1>
      </div>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          {traders.map((t) => (
            <button
              key={t}
              className={`${styles.traderBtn} ${t === activeTrader ? styles.activeTrader : ""}`}
              onClick={() => {
                setActiveTrader(t);
                setSearch("");
              }}
            >
              {t}
            </button>
          ))}
        </aside>

        <div className={styles.content}>
          <div className={styles.filterRow}>
            <input
              type="search"
              placeholder={`Search ${activeTrader ?? ""} items…`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
            <span className={styles.count}>{items.length} items</span>
          </div>

          <div className={styles.grid}>
            {items.map((item) => (
              <Link
                key={item.id}
                to={`/items/${item.id}`}
                className={styles.itemCard}
              >
                <div className={styles.iconWrap}>
                  <img
                    src={item.icon}
                    alt={item.name}
                    className={styles.icon}
                    loading="lazy"
                  />
                </div>
                <div className={styles.itemInfo}>
                  <div className={styles.itemName}>{item.name}</div>
                  <RarityBadge rarity={item.rarity} />
                  <div className={styles.price}>
                    <span className={styles.priceLabel}>Price:</span>
                    <span className={styles.priceValue}>
                      ₡ {item.trader_price?.toLocaleString()}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
