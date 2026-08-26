import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import {
  getItems,
  subscribeToItems,
} from "../data/itemsStore";

const filters = [
  "ทั้งหมด",
  "Bedroom",
  "My Desk",
  "Kitchen",
  "Closet",
];

export default function Items() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] =
    useState("ทั้งหมด");

  const [items, setItems] = useState(() =>
    getItems()
  );

  useEffect(() => {
    const unsubscribe = subscribeToItems(() => {
      setItems(getItems());
    });

    return unsubscribe;
  }, []);

  const filteredItems = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return items.filter((item) => {
      const name =
        item.name?.toLowerCase() || "";

      const category =
        item.category?.toLowerCase() || "";

      const storage =
        item.storage?.toLowerCase() || "";

      const matchesSearch =
        name.includes(keyword) ||
        category.includes(keyword) ||
        storage.includes(keyword);

      const matchesFilter =
        activeFilter === "ทั้งหมด" ||
        item.storage === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [items, search, activeFilter]);

  return (
    <div className="app-shell">
      <main className="items-page">
        <header className="items-header">
          <div>
            <span className="section-kicker">
              MY ITEMS
            </span>

            <h1>ของทั้งหมด</h1>

            <p>
              ค้นหาของที่คุณเก็บไว้ได้ง่าย ๆ
            </p>
          </div>

          <div className="items-count">
            <strong>{items.length}</strong>
            <span>items</span>
          </div>
        </header>

        <div className="items-search">
          <span>⌕</span>

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="ค้นหาชื่อของ หรือหมวดหมู่..."
          />

          {search && (
            <button
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}
        </div>

        <div className="items-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveFilter(filter)
              }
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="items-result">
          <span>
            {filteredItems.length} รายการ
          </span>

          {activeFilter !== "ทั้งหมด" && (
            <span className="selected-filter">
              {activeFilter}
            </span>
          )}
        </div>

        <section className="items-list">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <button
                className="item-card"
                key={item.id}
                onClick={() =>
                  navigate(`/item/${item.id}`)
                }
              >
                <div className="item-icon">
                  {item.icon}
                </div>

                <div className="item-info">
                  <strong>{item.name}</strong>

                  <span>
                    📍 {item.storage}
                  </span>

                  <small>
                    {item.category} · {item.date}
                  </small>
                </div>

                <span className="item-arrow">
                  ›
                </span>
              </button>
            ))
          ) : (
            <div className="empty-items">
              <div>📦</div>

              <strong>
                ไม่พบของที่ค้นหา
              </strong>

              <p>
                ลองเปลี่ยนคำค้นหาหรือเลือกพื้นที่อื่น
              </p>
            </div>
          )}
        </section>
      </main>

      <BottomNav />
    </div>
  );
}