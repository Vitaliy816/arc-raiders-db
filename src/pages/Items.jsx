import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchItems } from "../api/arcRaidersApi";
import ItemCard from "../components/ItemCard";
import Spinner from "../components/Spinner";
import Pagination from "../components/Pagination";
import styles from "./Browse.module.css";

const ITEM_TYPES = [
  "Weapon",
  "Armor",
  "Helmet",
  "Backpack",
  "Quick Use",
  "Shield",
  "Basic Material",
  "Topside Material",
  "Advanced Material",
  "Attachment",
  "Quest Item",
];

const RARITIES = ["Common", "Uncommon", "Rare", "Epic", "Legendary"];

export default function Items() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const search = searchParams.get("search") ?? "";
  const type = searchParams.get("type") ?? "";
  const rarity = searchParams.get("rarity") ?? "";
  const page = parseInt(searchParams.get("page") ?? "1", 10);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchItems({
        page,
        limit: 24,
        search,
        type,
        rarity,
      });
      setData(result);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [page, search, type, rarity]);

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

  function handleSearch(e) {
    if (e.key === "Enter" || e.type === "click") {
      setParam("search", e.target?.value ?? search);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Item Database</h1>
        {data?.pagination && (
          <span className={styles.count}>
            {data.pagination.total.toLocaleString()} items
          </span>
        )}
      </div>

      <div className={styles.filters}>
        <input
          type="search"
          placeholder="Search items…"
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
          value={type}
          onChange={(e) => setParam("type", e.target.value)}
          className={styles.select}
        >
          <option value="">All Types</option>
          {ITEM_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          value={rarity}
          onChange={(e) => setParam("rarity", e.target.value)}
          className={styles.select}
        >
          <option value="">All Rarities</option>
          {RARITIES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      {loading && <Spinner message="Loading items…" />}
      {error && <div className={styles.error}>Error: {error}</div>}

      {!loading && !error && (
        <>
          {data?.data?.length === 0 ? (
            <div className={styles.empty}>
              No items found. Try adjusting your filters.
            </div>
          ) : (
            <div className={styles.grid}>
              {data?.data?.map((item) => (
                <ItemCard key={item.id} item={item} />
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
