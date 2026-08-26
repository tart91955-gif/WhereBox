import { useEffect, useMemo, useState } from "react";
import StorageCard from "../components/StorageCard";
import BottomNav from "../components/BottomNav";
import { getItems } from "../data/itemsStore";

const storages = [
  {
    id: "bedroom",
    icon: "🛏️",
    name: "Bedroom",
    location: "ชั้น 2",
    color: "blue",
  },
  {
    id: "desk",
    icon: "💻",
    name: "My Desk",
    location: "ห้องนอน",
    color: "green",
  },
  {
    id: "kitchen",
    icon: "🍳",
    name: "Kitchen",
    location: "ชั้น 1",
    color: "orange",
  },
  {
    id: "closet",
    icon: "👕",
    name: "Closet",
    location: "ห้องนอน",
    color: "purple",
  },
];

export default function Home() {
  const [items, setItems] = useState(() => getItems());

  useEffect(() => {
    const refreshItems = () => {
      setItems(getItems());
    };

    window.addEventListener("wherebox-items-updated", refreshItems);
    window.addEventListener("storage", refreshItems);

    return () => {
      window.removeEventListener(
        "wherebox-items-updated",
        refreshItems
      );

      window.removeEventListener(
        "storage",
        refreshItems
      );
    };
  }, []);

  const storageCounts = useMemo(() => {
    return storages.map((storage) => {
      const storageName =
        storage.id === "bedroom"
          ? "Bedroom"
          : storage.id === "desk"
          ? "My Desk"
          : storage.id === "kitchen"
          ? "Kitchen"
          : "Closet";

      return {
        ...storage,
        count: items.filter(
          (item) => item.storage === storageName
        ).length,
      };
    });
  }, [items]);

  const recentItems = items.slice(0, 3);

  const totalItems = items.length;

  return (
    <div className="app-shell">
      <main className="home-page">

        {/* HEADER */}
        <header className="home-header">
          <div>
            <p className="eyebrow">WHEREBOX</p>

            <h1>
              เก็บของไว้ที่ไหน
              <br />
              <span>เราช่วยจำให้เอง 👋</span>
            </h1>
          </div>

          <button
            className="notification-button"
            type="button"
          >
            ♡
          </button>
        </header>


        {/* OVERVIEW */}
        <section className="overview-card">
          <div className="overview-main">
            <span className="overview-label">
              ของทั้งหมด
            </span>

            <div className="overview-number">
              {totalItems}
              <span>items</span>
            </div>

            <p>
              จัดเก็บไว้ใน {storageCounts.length} จุด
            </p>
          </div>

          <div className="overview-decoration">
            📦
          </div>
        </section>


        {/* SEARCH */}
        <section className="quick-search">
          <div className="search-icon">
            ⌕
          </div>

          <input
            type="text"
            placeholder="ค้นหาของที่เก็บไว้..."
            onFocus={() => {
              window.location.href = "/search";
            }}
          />

          <span className="shortcut">
            ⌘ K
          </span>
        </section>


        {/* STORAGE */}
        <section className="storage-section">
          <div className="section-header">
            <div>
              <span className="section-kicker">
                MY STORAGE
              </span>

              <h2>พื้นที่เก็บของ</h2>
            </div>

            <button
              className="view-all"
              type="button"
              onClick={() => {
                window.location.href = "/items";
              }}
            >
              ดูทั้งหมด →
            </button>
          </div>

          <section className="storage-grid">
            {storageCounts.map((storage) => (
              <StorageCard
                key={storage.id}
                {...storage}
              />
            ))}

            <button
              className="new-storage-card"
              type="button"
            >
              <span className="new-storage-icon">
                +
              </span>

              <div>
                <strong>
                  เพิ่มพื้นที่ใหม่
                </strong>

                <p>
                  สร้างกล่องหรือพื้นที่เก็บของ
                </p>
              </div>
            </button>
          </section>
        </section>


        {/* RECENT */}
        <section className="recent-section">

          <div className="recent-heading">
            <div>
              <span className="section-kicker">
                RECENT
              </span>

              <h2>
                ของที่เพิ่งเพิ่มเข้ามา
              </h2>

              <p>
                รายการล่าสุดจาก WHEREBOX
              </p>
            </div>

            {recentItems.length > 0 && (
              <button
                className="recent-view-all"
                type="button"
                onClick={() => {
                  window.location.href = "/items";
                }}
              >
                ดูทั้งหมด
                <span>→</span>
              </button>
            )}
          </div>


          {recentItems.length > 0 ? (
            <div className="recent-modern-list">
              {recentItems.map((item, index) => {
                const color =
                  index === 0
                    ? "green"
                    : index === 1
                    ? "blue"
                    : "orange";

                return (
                  <button
                    className="recent-modern-card"
                    key={item.id}
                    type="button"
                    style={{
                      "--recent-delay": `${index * 70}ms`,
                    }}
                    onClick={() => {
                      window.location.href =
                        `/item/${item.id}`;
                    }}
                  >
                    <div
                      className={`recent-modern-icon ${color}`}
                    >
                      {item.icon}
                    </div>

                    <div className="recent-modern-content">

                      <div className="recent-modern-top">
                        <strong>
                          {item.name}
                        </strong>

                        <span className="recent-modern-time">
                          {item.date}
                        </span>
                      </div>

                      <div className="recent-modern-meta">
                        <span>
                          {item.storage}
                        </span>

                        <span className="recent-dot">
                          •
                        </span>

                        <span>
                          {item.category}
                        </span>
                      </div>

                    </div>

                    <span className="recent-modern-arrow">
                      →
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="recent-empty">
              <div className="recent-empty-icon">
                📦
              </div>

              <strong>
                ยังไม่มีของที่เพิ่ม
              </strong>

              <p>
                เพิ่มของชิ้นแรกเพื่อเริ่มจัดระเบียบ
              </p>

              <button
                type="button"
                onClick={() => {
                  window.location.href = "/add";
                }}
              >
                ＋ เพิ่มของ
              </button>
            </div>
          )}

        </section>

      </main>

      <BottomNav />
    </div>
  );
}