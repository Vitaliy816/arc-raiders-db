import { useState, useEffect, useCallback } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { fetchArcs } from "../api/arcRaidersApi";
import Spinner from "../components/Spinner";
import Pagination from "../components/Pagination";
import styles from "./Browse.module.css";
import arcStyles from "./ARCs.module.css";

export default function ARCs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const search = searchParams.get("search") ?? "";
  const page = parseInt(searchParams.get("page") ?? "1", 10);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchArcs({ page, limit: 24, search });
      setData(result);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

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

  const arcs = data?.data ?? [];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>ARC Database</h1>
        {data?.pagination && (
          <span className={styles.count}>
            {data.pagination.total.toLocaleString()} ARCs
          </span>
        )}
      </div>
      <p className={arcStyles.subtitle}>
        ARCs are the robotic enemies and missions you encounter in the world of
        ARC Raiders.
      </p>

      <div className={styles.filters}>
        <input
          type="search"
          placeholder="Search ARCs…"
          defaultValue={search}
          className={styles.searchInput}
          onKeyDown={(e) => {
            if (e.key === "Enter") setParam("search", e.target.value);
          }}
          onChange={(e) => {
            if (!e.target.value) setParam("search", "");
          }}
        />
      </div>

      {loading && <Spinner message="Loading ARCs…" />}
      {error && <div className={styles.error}>Error: {error}</div>}

      {!loading && !error && (
        <>
          {arcs.length === 0 ? (
            <div className={styles.empty}>No ARCs found.</div>
          ) : (
            <div className={arcStyles.grid}>
              {arcs.map((arc) => (
                <div key={arc.id} className={arcStyles.card}>
                  {arc.icon && (
                    <img
                      src={arc.icon}
                      alt={arc.name}
                      className={arcStyles.arcIcon}
                      loading="lazy"
                    />
                  )}
                  <div className={arcStyles.cardBody}>
                    <div className={arcStyles.arcName}>{arc.name}</div>
                    {arc.description && (
                      <p className={arcStyles.arcDesc}>{arc.description}</p>
                    )}
                    {arc.loot?.length > 0 && (
                      <div className={arcStyles.lootSection}>
                        <div className={arcStyles.lootLabel}>Loot:</div>
                        <div className={arcStyles.lootList}>
                          {arc.loot.slice(0, 6).map((l) => (
                            <Link
                              key={l.item?.id ?? l.id}
                              to={`/items/${l.item?.id ?? l.id}`}
                              className={arcStyles.lootItem}
                              title={l.item?.name}
                            >
                              {l.item?.icon && (
                                <img
                                  src={l.item.icon}
                                  alt={l.item.name}
                                  className={arcStyles.lootIcon}
                                />
                              )}
                            </Link>
                          ))}
                          {arc.loot.length > 6 && (
                            <span className={arcStyles.lootMore}>
                              +{arc.loot.length - 6}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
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
