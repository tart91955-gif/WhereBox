import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import { getItems } from "../data/itemsStore";

export default function Profile() {
  const navigate = useNavigate();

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

  /* =====================================================
     STATISTICS
  ===================================================== */

  const totalItems = items.length;

  const storageCount = new Set(
    items
      .map((item) => item.storage)
      .filter(Boolean)
  ).size;

  const categoryCount = new Set(
    items
      .map((item) => item.category)
      .filter(Boolean)
  ).size;

  return (
    <div className="app-shell profile-shell">

      {/* =====================================================
          MAIN PROFILE PAGE
      ===================================================== */}

      <main className="profile-page">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <header className="profile-header profile-animate">

          <div className="profile-header-text">

            <span className="section-kicker">
              WHEREBOX
            </span>

            <h1>
              โปรไฟล์
            </h1>

            <p>
              จัดการการใช้งานของคุณ
            </p>

          </div>


          {/* Cute Profile Character */}

          <div className="profile-avatar profile-avatar-main">
            <span>🧸</span>
          </div>

        </header>


        {/* =====================================================
            PROFILE CARD
        ===================================================== */}

        <section className="profile-card profile-animate">

          <div className="profile-card-avatar">
            <span>🧸</span>
          </div>


          <div className="profile-card-info">

            <strong>
              ผู้ใช้ WHEREBOX
            </strong>

            <span>
              บัญชีของฉัน
            </span>

          </div>


          <button
            type="button"
            className="profile-edit-button"
            onClick={() =>
              alert("ระบบแก้ไขโปรไฟล์จะเพิ่มในขั้นถัดไป")
            }
          >
            แก้ไข
          </button>

        </section>


        {/* =====================================================
            STATISTICS
            ไม่เปลี่ยน
        ===================================================== */}

        <section className="profile-stats">

          {/* TOTAL ITEMS */}

          <div className="profile-stat profile-stat-1">

            <div className="profile-stat-icon">
              📦
            </div>

            <strong>
              {totalItems}
            </strong>

            <small>
              ของทั้งหมด
            </small>

          </div>


          {/* STORAGE */}

          <div className="profile-stat profile-stat-2">

            <div className="profile-stat-icon">
              🏠
            </div>

            <strong>
              {storageCount}
            </strong>

            <small>
              พื้นที่จัดเก็บ
            </small>

          </div>


          {/* CATEGORY */}

          <div className="profile-stat profile-stat-3">

            <div className="profile-stat-icon">
              🏷️
            </div>

            <strong>
              {categoryCount}
            </strong>

            <small>
              หมวดหมู่
            </small>

          </div>

        </section>


        {/* =====================================================
            MANAGEMENT
        ===================================================== */}

        <section className="profile-section profile-animate">

          <div className="profile-section-heading">

            <span className="section-kicker">
              MANAGE
            </span>

            <h2>
              จัดการของของคุณ
            </h2>

          </div>


          <div className="profile-menu">

            {/* =================================================
                ALL ITEMS
            ================================================= */}

            <button
              type="button"
              className="profile-menu-item"
              onClick={() => navigate("/items")}
            >

              <div className="profile-menu-icon green">
                📦
              </div>

              <div className="profile-menu-content">

                <strong>
                  ของทั้งหมด
                </strong>

                <span>
                  ดูและค้นหาของที่บันทึกไว้
                </span>

              </div>

              <b className="profile-menu-arrow">
                →
              </b>

            </button>


            {/* =================================================
                STORAGE
            ================================================= */}

            <button
              type="button"
              className="profile-menu-item"
              onClick={() => navigate("/")}
            >

              <div className="profile-menu-icon blue">
                🏠
              </div>

              <div className="profile-menu-content">

                <strong>
                  พื้นที่เก็บของ
                </strong>

                <span>
                  จัดการพื้นที่ที่ใช้เก็บของ
                </span>

              </div>

              <b className="profile-menu-arrow">
                →
              </b>

            </button>


            {/* =================================================
                HISTORY
            ================================================= */}

            <button
              type="button"
              className="profile-menu-item"
              onClick={() => navigate("/history")}
            >

              <div className="profile-menu-icon orange">
                🕘
              </div>

              <div className="profile-menu-content">

                <strong>
                  ประวัติของของ
                </strong>

                <span>
                  ดูรายการของที่บันทึกไว้ล่าสุด
                </span>

              </div>

              <b className="profile-menu-arrow">
                →
              </b>

            </button>

          </div>

        </section>


        {/* =====================================================
            SETTINGS
        ===================================================== */}

        <section className="profile-section profile-animate">

          <div className="profile-section-heading">

            <span className="section-kicker">
              SETTINGS
            </span>

            <h2>
              ตั้งค่า
            </h2>

          </div>


          <div className="profile-menu">

            {/* =================================================
                NOTIFICATION
            ================================================= */}

            <button
              type="button"
              className="profile-menu-item"
              onClick={() =>
                alert("ระบบแจ้งเตือนจะเพิ่มในขั้นถัดไป")
              }
            >

              <div className="profile-menu-icon purple">
                🔔
              </div>

              <div className="profile-menu-content">

                <strong>
                  การแจ้งเตือน
                </strong>

                <span>
                  จัดการการแจ้งเตือนของแอป
                </span>

              </div>

              <b className="profile-menu-arrow">
                →
              </b>

            </button>


            {/* =================================================
                APPEARANCE / THEME
            ================================================= */}

            <button
              type="button"
              className="profile-menu-item"
              onClick={() =>
                alert(
                  "ระบบธีมจะเพิ่มในขั้นถัดไป\nสามารถเลือกสีธีมและไอคอนน่ารัก ๆ ได้"
                )
              }
            >

              <div className="profile-menu-icon blue">
                🎨
              </div>

              <div className="profile-menu-content">

                <strong>
                  รูปลักษณ์
                </strong>

                <span>
                  เลือกสีธีมและไอคอนน่ารัก ๆ ของ WHEREBOX
                </span>

              </div>

              <b className="profile-menu-arrow">
                →
              </b>

            </button>

          </div>

        </section>


        {/* =====================================================
            ABOUT WHEREBOX
        ===================================================== */}

        <section className="profile-about profile-animate">

          <div className="profile-about-logo">
            📦
          </div>


          <div className="profile-about-info">

            <strong>
              WHEREBOX
            </strong>

            <p>
              เก็บของไว้ที่ไหน เราช่วยจำให้เอง
            </p>

          </div>

        </section>

      </main>


      {/* =====================================================
          VERSION
          แสดงเฉพาะหน้า PROFILE
      ===================================================== */}

      <div className="profile-version">

        <span>
          WHEREBOX
        </span>

        <small>
          v1.0.0
        </small>

      </div>


      {/* =====================================================
          BOTTOM NAV
      ===================================================== */}

      <BottomNav />

    </div>
  );
}