import styles from "./Pagination.module.css";

export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pageNumbers = [];
  const delta = 2;
  for (
    let i = Math.max(1, page - delta);
    i <= Math.min(totalPages, page + delta);
    i++
  ) {
    pageNumbers.push(i);
  }

  return (
    <div className={styles.wrap}>
      <button
        className={styles.btn}
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
      >
        ← Prev
      </button>
      {pageNumbers[0] > 1 && (
        <>
          <button className={styles.btn} onClick={() => onPageChange(1)}>
            1
          </button>
          {pageNumbers[0] > 2 && <span className={styles.ellipsis}>…</span>}
        </>
      )}
      {pageNumbers.map((n) => (
        <button
          key={n}
          className={`${styles.btn} ${n === page ? styles.active : ""}`}
          onClick={() => onPageChange(n)}
        >
          {n}
        </button>
      ))}
      {pageNumbers[pageNumbers.length - 1] < totalPages && (
        <>
          {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
            <span className={styles.ellipsis}>…</span>
          )}
          <button
            className={styles.btn}
            onClick={() => onPageChange(totalPages)}
          >
            {totalPages}
          </button>
        </>
      )}
      <button
        className={styles.btn}
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
      >
        Next →
      </button>
    </div>
  );
}
