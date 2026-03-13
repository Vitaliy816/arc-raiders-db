import { Link } from "react-router-dom";
import styles from "./QuestCard.module.css";

export default function QuestCard({ quest }) {
  const rewardCount = quest.rewards?.length ?? 0;
  const requiredCount = quest.required_items?.length ?? 0;

  return (
    <Link to={`/quests/${quest.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        {quest.image ? (
          <img
            src={quest.image}
            alt={quest.name}
            className={styles.image}
            loading="lazy"
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14,6L10,2H4A2,2 0 0,0 2,4V20A2,2 0 0,0 4,22H18A2,2 0 0,0 20,20V8L14,6Z" />
            </svg>
          </div>
        )}
      </div>
      <div className={styles.info}>
        <div className={styles.header}>
          <span className={styles.name}>{quest.name}</span>
          {quest.trader_name && (
            <span className={styles.trader}>{quest.trader_name}</span>
          )}
        </div>
        {quest.objectives?.length > 0 && (
          <p className={styles.objective}>{quest.objectives[0]}</p>
        )}
        <div className={styles.tags}>
          {requiredCount > 0 && (
            <span className={styles.tag}>
              {requiredCount} required item{requiredCount !== 1 ? "s" : ""}
            </span>
          )}
          {rewardCount > 0 && (
            <span className={styles.tagReward}>
              {rewardCount} reward{rewardCount !== 1 ? "s" : ""}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
