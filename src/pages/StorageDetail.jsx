import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import { getItems } from "../data/itemsStore";

const storageInfo = {
  bedroom: {
    name: "Bedroom",
    location: "ชั้น 2",
    icon: "🛏️",
    color: "blue",
  },

  desk: {
    name: "My Desk",
    location: "ห้องนอน",
    icon: "💻",
    color: "green",
  },

  kitchen: {
    name: "Kitchen",
    location: "ชั้น 1",
    icon: "🍳",
    color: "orange",
  },

  closet: {
    name: "Closet",
    location: "ห้องนอน",
    icon: "👕",
    color: "purple",
  },
};

const storageNames = {
  bedroom: "Bedroom",
  desk: "My Desk",
  kitchen: "Kitchen",
  closet: "Closet",
};

export default function StorageDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const storage = storageInfo[id];

  const allItems = getItems();

  const items = useMemo(() => {
    if (!storage) {
      return [];
    }

    return allItems.filter(
      (item) =>
        item.storage === storageNames[id]
    );
  }, [allItems, id, storage]);

  if (!storage) {
    return (
      <div className="app-shell">
        <main className="storage-detail-page">
          <button
            className="back-button"
            onClick={() => navigate("/")}
          >
            ←
          </button>

          <div className="empty-storage">
            <div>📦</div>

            <h1>ไม่พบพื้นที่นี้</h1>

            <p>
              พื้นที่จัดเก็บที่คุณกำลังหาไม่มีอยู่
            </p>
          </div>
        </main>

        <BottomNav />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <main className="storage-detail-page">
        <header className="storage-detail-header">
          <button
            className="back-button"
            onClick={() => navigate("/")}
          >
            ←
          </button>

          <div
            className={`detail-storage-icon ${storage.color}`}
          >
            {storage.icon}
          </div>

          <div className="detail-header-info">
            <span className="section-kicker">
              MY STORAGE
            </span>

            <h1>{storage.name}</h1>

            <p>
              📍 {storage.location}
            </p>
          </div>
        </header>

        <section className="storage-summary">
          <div>
            <span>ของทั้งหมด</span>

            <strong>{items.length}</strong>
          </div>

          <button
            className="detail-add-button"
            onClick={() =>
              navigate("/add")
            }
          >
            ＋ เพิ่มของ
          </button>
        </section>

        <div className="detail-section-title">
          <div>
            <span className="section-kicker">
              ITEMS
            </span>

            <h2>ของที่อยู่ที่นี่</h2>
          </div>

          <span className="item-total">
            {items.length} items
          </span>
        </div>

        <section className="storage-item-list">
          {items.length > 0 ? (
            items.map((item) => (
              <button
                className="storage-detail-item"
                key={item.id}
                onClick={() =>
                  navigate(
                    `/item/${item.id}`
                  )
                }
              >
                <div className="detail-item-icon">
                  {item.icon}
                </div>

                <div className="detail-item-info">
                  <strong>
                    {item.name}
                  </strong>

                  <span>
                    {item.category}
                  </span>

                  <small>
                    📍{" "}
                    {item.note ||
                      "ยังไม่ได้ระบุตำแหน่ง"}
                  </small>
                </div>

                <span className="detail-item-arrow">
                  →
                </span>
              </button>
            ))
          ) : (
            <div className="empty-storage">
              <div>📦</div>

              <h1>
                ยังไม่มีของในพื้นที่นี้
              </h1>

              <p>
                เพิ่มของชิ้นแรกในพื้นที่นี้ได้เลย
              </p>
            </div>
          )}
        </section>

        <button
          className="bottom-add-storage"
          onClick={() =>
            navigate("/add")
          }
        >
          <span>＋</span>
          เพิ่มของใน {storage.name}
        </button>
      </main>

      <BottomNav />
    </div>
  );
}