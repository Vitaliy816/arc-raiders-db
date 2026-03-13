import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchQuests } from "../api/arcRaidersApi";
import RarityBadge from "../components/RarityBadge";
import Spinner from "../components/Spinner";
import styles from "./Detail.module.css";

export default function QuestDetail() {
  const { id } = useParams();
  const [quest, setQuest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchQuests({ search: id, limit: 10 })
      .then((res) => {
        const exact = res?.data?.find((q) => q.id === id);
        setQuest(exact ?? res?.data?.[0] ?? null);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner message="Loading quest…" />;
  if (error) return <div className={styles.error}>Error: {error}</div>;
  if (!quest) return <div className={styles.error}>Quest not found.</div>;

  return (
    <div className={styles.page}>
      <Link to="/quests" className={styles.back}>
        ← Back to Quests
      </Link>

      {quest.image && (
        <img src={quest.image} alt={quest.name} className={styles.heroImage} />
      )}

      <div className={styles.card}>
        <div className={styles.mainInfo}>
          <div className={styles.titleRow}>
            <h1 className={styles.name}>{quest.name}</h1>
            {quest.trader_name && (
              <span className={styles.traderTag}>🛒 {quest.trader_name}</span>
            )}
          </div>

          {quest.objectives?.length > 0 && (
            <div className={styles.statsSection}>
              <h2 className={styles.sectionTitle}>Objectives</h2>
              <ul className={styles.objectiveList}>
                {quest.objectives.map((obj, i) => (
                  <li key={i} className={styles.objectiveItem}>
                    {obj}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {quest.required_items?.length > 0 && (
            <div className={styles.statsSection}>
              <h2 className={styles.sectionTitle}>Required Items to Hand In</h2>
              <div className={styles.itemList}>
                {quest.required_items.map((r) => (
                  <Link
                    key={r.id ?? r.item_id}
                    to={`/items/${r.item?.id ?? r.item_id ?? r.id}`}
                    className={styles.itemEntry}
                  >
                    {r.item?.icon && (
                      <img
                        src={r.item.icon}
                        alt={r.item.name}
                        className={styles.entryIcon}
                      />
                    )}
                    <div className={styles.entryText}>
                      <span className={styles.entryName}>
                        {r.item?.name ?? r.item_id}
                      </span>
                      <span className={styles.entryQty}>× {r.quantity}</span>
                      {r.item?.rarity && <RarityBadge rarity={r.item.rarity} />}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {quest.rewards?.length > 0 && (
            <div className={styles.statsSection}>
              <h2 className={styles.sectionTitle}>Rewards</h2>
              <div className={styles.itemList}>
                {quest.rewards.map((r) => (
                  <Link
                    key={r.id ?? r.item_id}
                    to={`/items/${r.item?.id ?? r.item_id ?? r.id}`}
                    className={styles.itemEntry}
                  >
                    {r.item?.icon && (
                      <img
                        src={r.item.icon}
                        alt={r.item.name}
                        className={styles.entryIcon}
                      />
                    )}
                    <div className={styles.entryText}>
                      <span className={styles.entryName}>
                        {r.item?.name ?? r.item_id}
                      </span>
                      <span className={styles.entryQty}>× {r.quantity}</span>
                      {r.item?.rarity && <RarityBadge rarity={r.item.rarity} />}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {quest.xp > 0 && (
            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>XP Reward:</span>
              <span className={styles.statValue}>
                {quest.xp.toLocaleString()} XP
              </span>
            </div>
          )}

          {quest.guide_links?.length > 0 && (
            <div className={styles.linksSection}>
              <h2 className={styles.sectionTitle}>Guides</h2>
              <div className={styles.linkList}>
                {quest.guide_links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.guideLink}
                  >
                    {l.label ?? l.url} ↗
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
