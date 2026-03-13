import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchItems } from "../api/arcRaidersApi";
import RarityBadge from "../components/RarityBadge";
import Spinner from "../components/Spinner";
import styles from "./Detail.module.css";

const STAT_LABELS = {
  damage: "Damage",
  health: "Health",
  shield: "Shield",
  weight: "Weight",
  value: "Base Value",
  fireRate: "Fire Rate",
  magazineSize: "Magazine Size",
  stability: "Stability",
  range: "Range",
  useTime: "Use Time",
  duration: "Duration",
  healing: "Healing",
  healingPerSecond: "Healing/s",
  stamina: "Stamina",
  staminaPerSecond: "Stamina/s",
  stackSize: "Stack Size",
  damageMitigation: "Damage Mitigation",
  backpackSlots: "Backpack Slots",
  quickUseSlots: "Quick Use Slots",
  safePocketSlots: "Safe Pocket Slots",
  augmentSlots: "Augment Slots",
  stealth: "Stealth",
  agility: "Agility",
  movementPenalty: "Movement Penalty",
  illuminationRadius: "Illumination Radius",
  radius: "Radius",
  arcStun: "ARC Stun",
  raiderStun: "Raider Stun",
};

export default function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchItems({ search: id, limit: 10 })
      .then((res) => {
        // Find exact match first, fallback to first result
        const exact = res?.data?.find((i) => i.id === id);
        setItem(exact ?? res?.data?.[0] ?? null);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner message="Loading item…" />;
  if (error) return <div className={styles.error}>Error: {error}</div>;
  if (!item) return <div className={styles.error}>Item not found.</div>;

  const stats = item.stat_block ?? {};
  const nonZeroStats = Object.entries(stats).filter(
    ([k, v]) => v !== 0 && v !== "" && STAT_LABELS[k],
  );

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
          {item.value > 0 && (
            <div className={styles.value}>
              <span>₡</span> {item.value.toLocaleString()}
            </div>
          )}
        </div>

        <div className={styles.mainInfo}>
          <div className={styles.titleRow}>
            <h1 className={styles.name}>{item.name}</h1>
            <RarityBadge rarity={item.rarity} />
          </div>

          {item.item_type && (
            <div className={styles.typePill}>{item.item_type}</div>
          )}

          {item.description && (
            <p className={styles.desc}>{item.description}</p>
          )}
          {item.flavor_text && (
            <p className={styles.flavorText}>"{item.flavor_text}"</p>
          )}

          {item.workbench && (
            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Crafted at:</span>
              <span>{item.workbench}</span>
            </div>
          )}

          {item.ammo_type && (
            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Ammo Type:</span>
              <span>{item.ammo_type}</span>
            </div>
          )}

          {item.loadout_slots?.length > 0 && (
            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Equip slots:</span>
              <span>{item.loadout_slots.join(", ")}</span>
            </div>
          )}

          {nonZeroStats.length > 0 && (
            <div className={styles.statsSection}>
              <h2 className={styles.sectionTitle}>Stats</h2>
              <div className={styles.statsGrid}>
                {nonZeroStats.map(([key, val]) => (
                  <div key={key} className={styles.statItem}>
                    <span className={styles.statLabel}>{STAT_LABELS[key]}</span>
                    <span className={styles.statValue}>
                      {typeof val === "number" ? val.toLocaleString() : val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {item.guide_links?.length > 0 && (
            <div className={styles.linksSection}>
              <h2 className={styles.sectionTitle}>Guides</h2>
              <div className={styles.linkList}>
                {item.guide_links.map((l) => (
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
