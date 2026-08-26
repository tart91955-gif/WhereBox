import { useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import {
  getItems,
  updateItem,
  deleteItem,
} from "../data/itemsStore";

const storages = [
  "Bedroom",
  "My Desk",
  "Kitchen",
  "Closet",
];

const categories = [
  "ของใช้ทั่วไป",
  "อุปกรณ์ไอที",
  "เสื้อผ้า",
  "หนังสือ",
  "เกม",
  "อื่น ๆ",
];

const icons = [
  "📦",
  "🎧",
  "🔑",
  "📷",
  "🎮",
  "👟",
  "📚",
  "💻",
];

const storageIcons = {
  Bedroom: "🛏️",
  "My Desk": "💻",
  Kitchen: "🍳",
  Closet: "👕",
};

export default function ItemDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const item = getItems().find(
    (currentItem) =>
      String(currentItem.id) === String(id)
  );

  const galleryInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const fileInputRef = useRef(null);

  const [editing, setEditing] = useState(false);

  const [name, setName] = useState(
    item?.name || ""
  );

  const [storage, setStorage] = useState(
    item?.storage || "Bedroom"
  );

  const [category, setCategory] = useState(
    item?.category || "ของใช้ทั่วไป"
  );

  const [note, setNote] = useState(
    item?.note || ""
  );

  const [icon, setIcon] = useState(
    item?.icon || "📦"
  );

  const [image, setImage] = useState(
    item?.image || ""
  );

  const [imagePickerOpen, setImagePickerOpen] =
    useState(false);

  /*
    ============================================================
    IMAGE SELECT
    ============================================================
  */

  const handleImageSelect = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("กรุณาเลือกไฟล์รูปภาพเท่านั้น");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert(
        "รูปภาพมีขนาดใหญ่เกินไป กรุณาเลือกภาพที่ไม่เกิน 10 MB"
      );
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
      setImagePickerOpen(false);
    };

    reader.onerror = () => {
      alert("ไม่สามารถอ่านรูปภาพได้");
    };

    reader.readAsDataURL(file);

    event.target.value = "";
  };

  /*
    ============================================================
    SAVE
    ============================================================
  */

  const handleSave = () => {
    if (!name.trim()) {
      alert("กรุณาใส่ชื่อของก่อน");
      return;
    }

    updateItem(item.id, {
      name: name.trim(),
      storage,
      category,
      note: note.trim(),
      icon,
      image: image || "",
    });

    alert("บันทึกการแก้ไขแล้ว");

    setEditing(false);
  };

  /*
    ============================================================
    CANCEL EDIT
    ============================================================
  */

  const handleCancelEdit = () => {
    setName(item.name || "");
    setStorage(item.storage || "Bedroom");
    setCategory(
      item.category || "ของใช้ทั่วไป"
    );
    setNote(item.note || "");
    setIcon(item.icon || "📦");
    setImage(item.image || "");

    setEditing(false);
  };

  /*
    ============================================================
    DELETE
    ============================================================
  */

  const handleDelete = () => {
    const confirmed = window.confirm(
      `ต้องการลบ "${item.name}" ใช่หรือไม่?`
    );

    if (!confirmed) return;

    deleteItem(item.id);

    alert("ลบของเรียบร้อยแล้ว");

    navigate("/items");
  };

  /*
    ============================================================
    ITEM NOT FOUND
    ============================================================
  */

  if (!item) {
    return (
      <div className="app-shell">
        <main className="storage-detail-page">

          <button
            type="button"
            className="back-button"
            onClick={() => navigate("/items")}
          >
            ←
          </button>

          <div className="empty-storage">
            <div>📦</div>

            <h1>ไม่พบของชิ้นนี้</h1>

            <p>
              ของที่คุณกำลังหาอาจถูกลบไปแล้ว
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

        {/* ======================================================
            HEADER
        ====================================================== */}

        <header className="storage-detail-header">

          <button
            type="button"
            className="back-button"
            onClick={() => navigate("/items")}
            aria-label="ย้อนกลับ"
          >
            ←
          </button>

          <div className="detail-header-info">

            <span className="section-kicker">
              {editing
                ? "EDIT ITEM"
                : "ITEM DETAIL"}
            </span>

            <h1>
              {editing
                ? "แก้ไขสิ่งของ"
                : item.name}
            </h1>

            <p>
              📍{" "}
              {editing
                ? storage
                : item.storage}
            </p>

          </div>

        </header>


        {/* ======================================================
            VIEW MODE
        ====================================================== */}

        {!editing && (
          <>

            {/* IMAGE */}

            <section className="item-view-photo">

              {item.image ? (
                <div className="item-view-photo-frame">

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                </div>
              ) : (
                <div className="item-view-photo-empty">

                  <div className="item-view-photo-empty-icon">
                    {item.icon || "📦"}
                  </div>

                  <strong>
                    ยังไม่มีรูปภาพ
                  </strong>

                  <span>
                    เพิ่มรูปเพื่อให้จำสิ่งของได้ง่ายขึ้น
                  </span>

                </div>
              )}

            </section>


            {/* SUMMARY */}

            <section className="storage-summary">

              <div>
                <span>
                  หมวดหมู่
                </span>

                <strong>
                  {item.category}
                </strong>
              </div>

              <button
                type="button"
                className="detail-add-button"
                onClick={() => setEditing(true)}
              >
                ✎ แก้ไข
              </button>

            </section>


            {/* INFORMATION */}

            <div className="detail-section-title">

              <div>
                <span className="section-kicker">
                  INFORMATION
                </span>

                <h2>
                  ข้อมูลของ
                </h2>
              </div>

            </div>


            <section className="storage-item-list">

              <div className="storage-detail-item">

                <div className="detail-item-icon">
                  {item.icon || "📦"}
                </div>

                <div className="detail-item-info">

                  <strong>
                    {item.name}
                  </strong>

                  <span>
                    {item.category}
                  </span>

                  <small>
                    📍 {item.storage}
                  </small>

                  {item.note && (
                    <small>
                      📝 {item.note}
                    </small>
                  )}

                </div>

              </div>

            </section>


            {/* DELETE */}

            <button
              type="button"
              className="item-detail-delete"
              onClick={handleDelete}
            >
              <span>🗑️</span>
              <span>
                ลบของชิ้นนี้
              </span>
            </button>

          </>
        )}


        {/* ======================================================
            EDIT MODE
        ====================================================== */}

        {editing && (
          <section className="item-edit-form">

            {/* ==================================================
                PHOTO EDITOR
            ================================================== */}

            <section className="item-edit-photo-section">

              <div className="item-edit-section-heading">

                <div>
                  <span className="item-edit-label">
                    รูปภาพสิ่งของ
                  </span>

                  <p>
                    ใช้รูปจริงเพื่อช่วยให้ค้นหาของได้ง่ายขึ้น
                  </p>
                </div>

                {image && (
                  <span className="item-edit-photo-badge">
                    ✓ มีรูป
                  </span>
                )}

              </div>


              {/* PHOTO PREVIEW */}

              {image ? (

                <div className="item-edit-photo-preview">

                  <img
                    src={image}
                    alt={name || "รูปสิ่งของ"}
                  />

                  <div className="item-edit-photo-toolbar">

                    <button
                      type="button"
                      onClick={() =>
                        setImagePickerOpen(true)
                      }
                    >
                      📷 เปลี่ยนรูป
                    </button>

                    <button
                      type="button"
                      className="item-edit-photo-remove"
                      onClick={() =>
                        setImage("")
                      }
                    >
                      ลบรูป
                    </button>

                  </div>

                </div>

              ) : (

                <button
                  type="button"
                  className="item-edit-photo-empty"
                  onClick={() =>
                    setImagePickerOpen(true)
                  }
                >

                  <div className="item-edit-photo-empty-icon">
                    {icon || "📦"}
                  </div>

                  <div className="item-edit-photo-empty-content">

                    <strong>
                      เพิ่มรูปภาพ
                    </strong>

                    <span>
                      คลังรูปภาพ · กล้อง · ไฟล์
                    </span>

                  </div>

                  <div className="item-edit-photo-arrow">
                    ›
                  </div>

                </button>

              )}


              {/* HIDDEN INPUTS */}

              <input
                ref={galleryInputRef}
                type="file"
                accept="image/*"
                className="item-edit-hidden-input"
                onChange={handleImageSelect}
              />

              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="item-edit-hidden-input"
                onChange={handleImageSelect}
              />

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="item-edit-hidden-input"
                onChange={handleImageSelect}
              />

            </section>


            {/* ==================================================
                NAME
            ================================================== */}

            <section className="form-section">

              <label>
                ชื่อของ
              </label>

              <input
                className="form-input"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="เช่น หูฟัง Bluetooth"
              />

            </section>


            {/* ==================================================
                ICON
            ================================================== */}

            <section className="form-section">

              <label>
                เลือกไอคอน
              </label>

              <div className="icon-picker">

                {icons.map((itemIcon) => (

                  <button
                    type="button"
                    key={itemIcon}
                    className={
                      icon === itemIcon
                        ? "icon-option active"
                        : "icon-option"
                    }
                    onClick={() =>
                      setIcon(itemIcon)
                    }
                  >
                    {itemIcon}
                  </button>

                ))}

              </div>

            </section>


            {/* ==================================================
                STORAGE
            ================================================== */}

            <section className="form-section">

              <label>
                เก็บไว้ที่ไหน?
              </label>

              <div className="choice-grid">

                {storages.map((itemStorage) => (

                  <button
                    type="button"
                    key={itemStorage}
                    className={
                      storage === itemStorage
                        ? "choice-card active"
                        : "choice-card"
                    }
                    onClick={() =>
                      setStorage(itemStorage)
                    }
                  >

                    <span>
                      {storageIcons[itemStorage]}
                    </span>

                    <strong>
                      {itemStorage}
                    </strong>

                    {storage === itemStorage && (
                      <small>
                        ✓
                      </small>
                    )}

                  </button>

                ))}

              </div>

            </section>


            {/* ==================================================
                CATEGORY
            ================================================== */}

            <section className="form-section">

              <label>
                หมวดหมู่
              </label>

              <select
                className="form-input"
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value)
                }
              >

                {categories.map(
                  (itemCategory) => (

                    <option
                      key={itemCategory}
                      value={itemCategory}
                    >
                      {itemCategory}
                    </option>

                  )
                )}

              </select>

            </section>


            {/* ==================================================
                NOTE
            ================================================== */}

            <section className="form-section">

              <label>
                หมายเหตุ{" "}
                <span>
                  (ไม่จำเป็น)
                </span>
              </label>

              <textarea
                className="form-input form-textarea"
                value={note}
                onChange={(event) =>
                  setNote(event.target.value)
                }
                placeholder="เช่น อยู่ในลิ้นชักด้านซ้าย"
                rows="4"
              />

            </section>


            {/* ==================================================
                ACTIONS
            ================================================== */}

            <div className="item-edit-actions">

              <button
                type="button"
                className="item-edit-save"
                onClick={handleSave}
              >
                ✓
                <span>
                  บันทึกการแก้ไข
                </span>
              </button>

              <button
                type="button"
                className="item-edit-cancel"
                onClick={handleCancelEdit}
              >
                ยกเลิก
              </button>

            </div>

          </section>
        )}

      </main>


      {/* ========================================================
          IMAGE PICKER
      ======================================================== */}

      {imagePickerOpen && (

        <div
          className="item-photo-picker-overlay"
          onClick={() =>
            setImagePickerOpen(false)
          }
        >

          <div
            className="item-photo-picker"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="item-photo-picker-handle" />

            <div className="item-photo-picker-header">

              <div>

                <span>
                  PHOTO
                </span>

                <h2>
                  เพิ่มรูปภาพ
                </h2>

                <p>
                  เลือกวิธีที่ต้องการเพิ่มรูป
                </p>

              </div>

              <button
                type="button"
                onClick={() =>
                  setImagePickerOpen(false)
                }
                aria-label="ปิด"
              >
                ×
              </button>

            </div>


            <div className="item-photo-picker-options">

              {/* GALLERY */}

              <button
                type="button"
                className="item-photo-picker-option"
                onClick={() =>
                  galleryInputRef.current?.click()
                }
              >

                <div className="item-photo-picker-icon">
                  🖼️
                </div>

                <div>
                  <strong>
                    คลังรูปภาพ
                  </strong>

                  <span>
                    เลือกรูปที่มีอยู่แล้ว
                  </span>
                </div>

                <b>
                  ›
                </b>

              </button>


              {/* CAMERA */}

              <button
                type="button"
                className="item-photo-picker-option"
                onClick={() =>
                  cameraInputRef.current?.click()
                }
              >

                <div className="item-photo-picker-icon">
                  📷
                </div>

                <div>
                  <strong>
                    ถ่ายรูป
                  </strong>

                  <span>
                    ใช้กล้องถ่ายสิ่งของ
                  </span>
                </div>

                <b>
                  ›
                </b>

              </button>


              {/* FILE */}

              <button
                type="button"
                className="item-photo-picker-option"
                onClick={() =>
                  fileInputRef.current?.click()
                }
              >

                <div className="item-photo-picker-icon">
                  📁
                </div>

                <div>
                  <strong>
                    เลือกจากไฟล์
                  </strong>

                  <span>
                    เลือกรูปจากคอมพิวเตอร์
                  </span>
                </div>

                <b>
                  ›
                </b>

              </button>

            </div>


            <button
              type="button"
              className="item-photo-picker-cancel"
              onClick={() =>
                setImagePickerOpen(false)
              }
            >
              ยกเลิก
            </button>

          </div>

        </div>

      )}


      <BottomNav />

    </div>
  );
}