import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import { getItems } from "../data/itemsStore";

export default function Search() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");

  const items = getItems();

  const results = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    if (!keyword) {
      return [];
    }

    return items.filter((item) => {
      const name = item.name?.toLowerCase() || "";
      const category = item.category?.toLowerCase() || "";
      const storage = item.storage?.toLowerCase() || "";
      const note = item.note?.toLowerCase() || "";

      return (
        name.includes(keyword) ||
        category.includes(keyword) ||
        storage.includes(keyword) ||
        note.includes(keyword)
      );
    });
  }, [query, items]);

  return (
    <div className="app-shell">
      <main className="items-page">
        <header className="items-header">
          <div>
            <span className="section-kicker">
              SEARCH
            </span>

            <h1>
              ค้นหาของ
            </h1>

            <p>
              ค้นหาของที่คุณเคยบันทึกไว้
            </p>
          </div>

          {query.trim() && (
            <div className="items-count">
              <strong>
                {results.length}
              </strong>

              <span>
                ผลลัพธ์
              </span>
            </div>
          )}
        </header>

        <div className="items-search">
          <span>
            ⌕
          </span>

          <input
            value={query}
            onChange={(e) =>
              setQuery(e.target.value)
            }
            placeholder="ค้นหาชื่อของ หมวดหมู่ หรือพื้นที่..."
            autoFocus
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="ล้างการค้นหา"
            >
              ×
            </button>
          )}
        </div>

        {!query.trim() ? (
          <div className="empty-items">
            <div>
              🔎
            </div>

            <strong>
              ค้นหาของที่ต้องการ
            </strong>

            <p>
              ลองค้นหาด้วยชื่อของ หมวดหมู่
              หรือพื้นที่จัดเก็บ
            </p>
          </div>
        ) : results.length > 0 ? (
          <>
            <div className="items-result">
              <span>
                พบ {results.length} รายการ
              </span>

              <span className="selected-filter">
                "{query}"
              </span>
            </div>

            <section className="items-list">
              {results.map((item) => (
                <button
                  key={item.id}
                  className="item-card"
                  onClick={() =>
                    navigate(
                      `/item/${item.id}`
                    )
                  }
                >
                  <div className="item-icon">
                    {item.icon}
                  </div>

                  <div className="item-info">
                    <strong>
                      {item.name}
                    </strong>

                    <span>
                      {item.category}
                    </span>

                    <small>
                      📍 {item.storage}
                      {item.note
                        ? ` · ${item.note}`
                        : ""}
                    </small>
                  </div>

                  <span className="item-arrow">
                    →
                  </span>
                </button>
              ))}
            </section>
          </>
        ) : (
          <div className="empty-items">
            <div>
              📦
            </div>

            <strong>
              ไม่พบของที่ค้นหา
            </strong>

            <p>
              ลองใช้คำค้นหาอื่นดู
            </p>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}