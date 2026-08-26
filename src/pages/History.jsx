import { useEffect, useState } from "react";
import BottomNav from "../components/BottomNav";
import { getItems } from "../data/itemsStore";

export default function History() {
  const [items, setItems] = useState(() => getItems());

  useEffect(() => {
    const refreshItems = () => {
      setItems(getItems());
    };

    window.addEventListener("storage", refreshItems);
    window.addEventListener("focus", refreshItems);

    return () => {
      window.removeEventListener("storage", refreshItems);
      window.removeEventListener("focus", refreshItems);
    };
  }, []);

  return (
    <div className="app-shell history-shell">

      {/* =========================
          MAIN
      ========================= */}
      <main className="history-page">

        {/* HEADER */}
        <header className="history-header profile-animate">

          <div className="history-header-text">

            <span className="section-kicker">
              WHEREBOX
            </span>

            <h1>
              ประวัติของของ
            </h1>

            <p>
              ดูรายการของที่บันทึกไว้ในระบบ
            </p>

          </div>

          <div className="history-header-icon">
            🕘
          </div>

        </header>


        {/* SUMMARY */}
        <section className="history-summary profile-animate">

          <div className="history-summary-icon">
            📦
          </div>

          <div>
            <strong>
              {items.length}
            </strong>

            <span>
              รายการของทั้งหมด
            </span>
          </div>

        </section>


        {/* HISTORY LIST */}
        <section className="history-section profile-animate">

          <div className="profile-section-heading">

            <span className="section-kicker">
              HISTORY
            </span>

            <h2>
              รายการล่าสุด
            </h2>

          </div>


          {items.length === 0 ? (

            /* EMPTY STATE */
            <div className="history-empty">

              <div className="history-empty-icon">
                📦
              </div>

              <strong>
                ยังไม่มีประวัติ
              </strong>

              <p>
                เมื่อคุณเพิ่มของใหม่ รายการจะแสดงที่นี่
              </p>

            </div>

          ) : (

            <div className="history-list">

              {[...items].reverse().map((item, index) => (

                <div
                  className="history-item"
                  key={item.id ?? index}
                >

                  <div className="history-item-icon">
                    📦
                  </div>


                  <div className="history-item-content">

                    <strong>
                      {item.name || "ไม่มีชื่อของ"}
                    </strong>

                    <span>
                      {item.category || "ไม่มีหมวดหมู่"}
                    </span>

                    <small>
                      {item.storage
                        ? `เก็บไว้ที่ ${item.storage}`
                        : "ยังไม่ได้ระบุพื้นที่เก็บ"}
                    </small>

                  </div>


                  <div className="history-item-arrow">
                    →
                  </div>

                </div>

              ))}

            </div>

          )}

        </section>


        {/* SMALL NOTE */}
        <div className="history-note profile-animate">

          <span>
            💡
          </span>

          <p>
            รายการนี้อ้างอิงจากของที่บันทึกไว้ใน WHEREBOX
          </p>

        </div>

      </main>


      {/* VERSION — เฉพาะหน้า History */}
      <div className="site-version history-version">
        WHEREBOX · v1.0.0
      </div>


      <BottomNav />

    </div>
  );
}