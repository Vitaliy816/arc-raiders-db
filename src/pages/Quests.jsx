import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchQuests } from "../api/arcRaidersApi";
import QuestCard from "../components/QuestCard";
import Spinner from "../components/Spinner";
import Pagination from "../components/Pagination";
import styles from "./Browse.module.css";

const TRADERS = ["Celeste", "Apollo", "Reyes", "Echo"];

export default function Quests() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const search = searchParams.get("search") ?? "";
  const trader = searchParams.get("trader") ?? "";
  const page = parseInt(searchParams.get("page") ?? "1", 10);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchQuests({ page, limit: 24, search, trader });
      setData(result);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [page, search, trader]);

  useEffect(() => {
    load();
  }, [load]);

  function setParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    setSearchParams(next);
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Quest Database</h1>
        {data?.pagination && (
          <span className={styles.count}>
            {data.pagination.total.toLocaleString()} quests
          </span>
        )}
      </div>

      <div className={styles.filters}>
        <input
          type="search"
          placeholder="Search quests…"
          defaultValue={search}
          className={styles.searchInput}
          onKeyDown={(e) => {
            if (e.key === "Enter") setParam("search", e.target.value);
          }}
          onChange={(e) => {
            if (!e.target.value) setParam("search", "");
          }}
        />
        <select
          value={trader}
          onChange={(e) => setParam("trader", e.target.value)}
          className={styles.select}
        >
          <option value="">All Traders</option>
          {TRADERS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {loading && <Spinner message="Loading quests…" />}
      {error && <div className={styles.error}>Error: {error}</div>}

      {!loading && !error && (
        <>
          {data?.data?.length === 0 ? (
            <div className={styles.empty}>
              No quests found. Try adjusting your filters.
            </div>
          ) : (
            <div
              className={styles.grid}
              style={{
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              }}
            >
              {data?.data?.map((q) => (
                <QuestCard key={q.id} quest={q} />
              ))}
            </div>
          )}
          <Pagination
            page={page}
            totalPages={data?.pagination?.totalPages ?? 1}
            onPageChange={(n) => {
              const next = new URLSearchParams(searchParams);
              next.set("page", n);
              setSearchParams(next);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </>
      )}
    </div>
  );
}
