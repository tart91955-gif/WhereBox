import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import { addItem } from "../data/itemsStore";

const storages = [
  {
    id: "Bedroom",
    name: "Bedroom",
    icon: "🛏️",
    description: "ห้องนอน",
  },
  {
    id: "My Desk",
    name: "My Desk",
    icon: "💻",
    description: "โต๊ะทำงาน",
  },
  {
    id: "Kitchen",
    name: "Kitchen",
    icon: "🍳",
    description: "ห้องครัว",
  },
  {
    id: "Closet",
    name: "Closet",
    icon: "👕",
    description: "ตู้เสื้อผ้า",
  },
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
  "📱",
  "⌚",
  "🎒",
  "🧰",
];

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_IMAGE_WIDTH = 1600;
const IMAGE_QUALITY = 0.82;

/* =========================================================
   IMAGE COMPRESSION
   ลดขนาดรูปก่อนเก็บใน localStorage
========================================================= */

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();

      img.onload = () => {
        try {
          let width = img.width;
          let height = img.height;

          if (width > MAX_IMAGE_WIDTH) {
            const ratio = MAX_IMAGE_WIDTH / width;

            width = MAX_IMAGE_WIDTH;
            height = Math.round(height * ratio);
          }

          const canvas = document.createElement("canvas");

          canvas.width = width;
          canvas.height = height;

          const context = canvas.getContext("2d");

          if (!context) {
            reject(new Error("ไม่สามารถสร้าง Canvas ได้"));
            return;
          }

          context.drawImage(
            img,
            0,
            0,
            width,
            height
          );

          const compressed = canvas.toDataURL(
            "image/jpeg",
            IMAGE_QUALITY
          );

          resolve(compressed);
        } catch (error) {
          reject(error);
        }
      };

      img.onerror = () => {
        reject(new Error("ไม่สามารถโหลดรูปภาพได้"));
      };

      img.src = reader.result;
    };

    reader.onerror = () => {
      reject(new Error("ไม่สามารถอ่านไฟล์ได้"));
    };

    reader.readAsDataURL(file);
  });
}

export default function AddItem() {
  const navigate = useNavigate();

  const galleryInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const fileInputRef = useRef(null);

  const [name, setName] = useState("");
  const [storage, setStorage] = useState("Bedroom");
  const [category, setCategory] = useState("ของใช้ทั่วไป");
  const [note, setNote] = useState("");
  const [icon, setIcon] = useState("📦");

  const [image, setImage] = useState("");
  const [imageSourceOpen, setImageSourceOpen] = useState(false);

  const [isProcessingImage, setIsProcessingImage] =
    useState(false);

  const [isSaving, setIsSaving] = useState(false);

  /* =========================================================
     IMAGE SELECT
  ========================================================= */

  const handleImageSelect = async (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("กรุณาเลือกไฟล์รูปภาพเท่านั้น");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      alert(
        "รูปภาพมีขนาดใหญ่เกินไป\n\nกรุณาเลือกภาพที่มีขนาดไม่เกิน 10 MB"
      );

      event.target.value = "";
      return;
    }

    try {
      setIsProcessingImage(true);

      const compressedImage = await compressImage(file);

      setImage(compressedImage);
      setImageSourceOpen(false);
    } catch (error) {
      console.error(
        "Image processing error:",
        error
      );

      alert(
        "ไม่สามารถประมวลผลรูปภาพได้\nกรุณาลองเลือกรูปอื่น"
      );
    } finally {
      setIsProcessingImage(false);

      /*
        reset input
        เพื่อให้เลือกไฟล์เดิมซ้ำได้
      */
      event.target.value = "";
    }
  };

  /* =========================================================
     REMOVE IMAGE
  ========================================================= */

  const removeImage = () => {
    setImage("");
  };

  /* =========================================================
     OPEN IMAGE PICKER
  ========================================================= */

  const openGallery = () => {
    galleryInputRef.current?.click();
  };

  const openCamera = () => {
    cameraInputRef.current?.click();
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  /* =========================================================
     SUBMIT
  ========================================================= */

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isSaving || isProcessingImage) {
      return;
    }

    const cleanName = name.trim();

    if (!cleanName) {
      alert("กรุณาใส่ชื่อของก่อน");
      return;
    }

    setIsSaving(true);

    try {
      addItem({
        name: cleanName,
        storage,
        category,
        note: note.trim(),
        icon,
        image: image || "",
        date: "เพิ่มวันนี้",
        createdAt: new Date().toISOString(),
      });

      navigate("/items");
    } catch (error) {
      console.error(
        "Add item error:",
        error
      );

      alert(
        "ไม่สามารถบันทึกของชิ้นนี้ได้\n\nถ้ารูปมีขนาดใหญ่มาก กรุณาลองใช้รูปอื่น"
      );

      setIsSaving(false);
    }
  };

  return (
    <div className="app-shell add-item-shell">
      <main className="add-item-page">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <header className="add-item-header">

          <button
            type="button"
            className="back-button"
            onClick={() => navigate(-1)}
            aria-label="ย้อนกลับ"
          >
            <span>←</span>
          </button>

          <div className="add-item-header-text">

            <div className="add-item-header-label">
              <span className="add-item-header-dot" />
              NEW ITEM
            </div>

            <h1>เพิ่มของ</h1>

            <p>
              บันทึกข้อมูลสิ่งของและตำแหน่งจัดเก็บ
            </p>

          </div>

        </header>


        {/* =====================================================
            FORM
        ===================================================== */}

        <form
          className="add-item-form"
          onSubmit={handleSubmit}
        >

          {/* ===================================================
              IMAGE SECTION
          =================================================== */}

          <section className="add-item-card add-item-photo-card">

            <div className="add-item-card-heading">

              <div>

                <div className="add-item-heading-row">

                  <div className="add-item-heading-icon">
                    <span>▣</span>
                  </div>

                  <div>
                    <h2>รูปภาพสิ่งของ</h2>

                    <p>
                      เพิ่มรูปเพื่อช่วยให้ค้นหาของได้ง่ายขึ้น
                    </p>
                  </div>

                </div>

              </div>

              {image && (
                <span className="add-item-image-badge">
                  <span>✓</span>
                  มีรูปภาพ
                </span>
              )}

            </div>


            {/* =================================================
                IMAGE PREVIEW
            ================================================= */}

            {image ? (

              <div className="add-item-image-preview">

                <img
                  src={image}
                  alt={name || "รูปสิ่งของ"}
                />

                <div className="add-item-image-preview-overlay">

                  <div className="add-item-image-preview-actions">

                    <button
                      type="button"
                      onClick={() =>
                        setImageSourceOpen(true)
                      }
                      className="add-item-preview-button"
                    >
                      <span>↻</span>
                      เปลี่ยนรูป
                    </button>

                    <button
                      type="button"
                      onClick={removeImage}
                      className="add-item-preview-remove"
                    >
                      <span>×</span>
                      ลบรูป
                    </button>

                  </div>

                </div>

              </div>

            ) : (

              <button
                type="button"
                className="add-item-upload-area"
                onClick={() =>
                  setImageSourceOpen(true)
                }
                disabled={isProcessingImage}
              >

                <div className="add-item-upload-icon">
                  {isProcessingImage ? "…" : "＋"}
                </div>

                <div className="add-item-upload-content">

                  <strong>
                    {isProcessingImage
                      ? "กำลังประมวลผลรูป..."
                      : "เพิ่มรูปภาพ"}
                  </strong>

                  <span>
                    เลือกจากคลัง • ถ่ายรูป • ไฟล์ในเครื่อง
                  </span>

                </div>

                <div className="add-item-upload-arrow">
                  →
                </div>

              </button>

            )}


            {/* =================================================
                HIDDEN INPUTS
            ================================================= */}

            <input
              ref={galleryInputRef}
              type="file"
              accept="image/*"
              className="add-item-hidden-input"
              onChange={handleImageSelect}
            />

            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="add-item-hidden-input"
              onChange={handleImageSelect}
            />

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="add-item-hidden-input"
              onChange={handleImageSelect}
            />

            <div className="add-item-photo-note">
              รองรับ JPG, PNG, WEBP และรูปภาพทั่วไป • สูงสุด 10 MB
            </div>

          </section>


          {/* ===================================================
              BASIC INFORMATION
          =================================================== */}

          <section className="add-item-card">

            <div className="add-item-card-heading">
              <div>

                <h2>ข้อมูลของ</h2>

                <p>
                  ตั้งชื่อและเลือกประเภทของสิ่งของ
                </p>

              </div>
            </div>


            {/* NAME */}

            <div className="add-item-field">

              <label htmlFor="item-name">
                ชื่อของ
                <span className="required">*</span>
              </label>

              <input
                id="item-name"
                className="add-item-input"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="เช่น หูฟัง Bluetooth"
                maxLength={100}
                autoFocus
              />

            </div>


            {/* ICON */}

            <div className="add-item-field">

              <label>
                ไอคอน
              </label>

              <div className="add-item-icon-grid">

                {icons.map((itemIcon) => (
                  <button
                    type="button"
                    key={itemIcon}
                    className={
                      icon === itemIcon
                        ? "add-item-icon-option active"
                        : "add-item-icon-option"
                    }
                    onClick={() =>
                      setIcon(itemIcon)
                    }
                    aria-label={`เลือกไอคอน ${itemIcon}`}
                  >
                    {itemIcon}
                  </button>
                ))}

              </div>

            </div>

          </section>


          {/* ===================================================
              STORAGE
          =================================================== */}

          <section className="add-item-card">

            <div className="add-item-card-heading">

              <div>

                <h2>ตำแหน่งจัดเก็บ</h2>

                <p>
                  ของชิ้นนี้อยู่ที่ไหน?
                </p>

              </div>

            </div>


            <div className="add-item-storage-grid">

              {storages.map((itemStorage) => {

                const isActive =
                  storage === itemStorage.id;

                return (
                  <button
                    type="button"
                    key={itemStorage.id}
                    className={
                      isActive
                        ? "add-item-storage-option active"
                        : "add-item-storage-option"
                    }
                    onClick={() =>
                      setStorage(itemStorage.id)
                    }
                  >

                    <div className="add-item-storage-icon">
                      {itemStorage.icon}
                    </div>

                    <div className="add-item-storage-info">

                      <strong>
                        {itemStorage.name}
                      </strong>

                      <span>
                        {itemStorage.description}
                      </span>

                    </div>

                    <div className="add-item-storage-check">
                      {isActive ? "✓" : ""}
                    </div>

                  </button>
                );
              })}

            </div>

          </section>


          {/* ===================================================
              CATEGORY
          =================================================== */}

          <section className="add-item-card">

            <div className="add-item-card-heading">

              <div>

                <h2>หมวดหมู่</h2>

                <p>
                  จัดกลุ่มของเพื่อให้ค้นหาได้ง่าย
                </p>

              </div>

            </div>


            <div className="add-item-category-list">

              {categories.map((itemCategory) => {

                const isActive =
                  category === itemCategory;

                return (
                  <button
                    type="button"
                    key={itemCategory}
                    className={
                      isActive
                        ? "add-item-category-option active"
                        : "add-item-category-option"
                    }
                    onClick={() =>
                      setCategory(itemCategory)
                    }
                  >

                    <span>
                      {itemCategory}
                    </span>

                    {isActive && (
                      <b>✓</b>
                    )}

                  </button>
                );
              })}

            </div>

          </section>


          {/* ===================================================
              NOTE
          =================================================== */}

          <section className="add-item-card">

            <div className="add-item-card-heading">

              <div>

                <h2>รายละเอียดเพิ่มเติม</h2>

                <p>
                  เพิ่มข้อมูลที่ช่วยให้จำตำแหน่งของได้
                </p>

              </div>

              <span className="add-item-optional">
                ไม่จำเป็น
              </span>

            </div>


            <div className="add-item-field">

              <label htmlFor="item-note">
                หมายเหตุ
              </label>

              <textarea
                id="item-note"
                className="add-item-textarea"
                value={note}
                onChange={(event) =>
                  setNote(event.target.value)
                }
                placeholder="เช่น อยู่ในลิ้นชักด้านซ้าย ชั้นที่ 2"
                rows={5}
                maxLength={500}
              />

              <div className="add-item-character-count">
                {note.length}/500
              </div>

            </div>

          </section>


          {/* ===================================================
              SUBMIT
          =================================================== */}

          <div className="add-item-submit-area">

            <button
              type="submit"
              className="add-item-submit-button"
              disabled={
                isSaving ||
                isProcessingImage ||
                !name.trim()
              }
            >

              <span className="add-item-submit-icon">
                {isSaving ? "…" : "＋"}
              </span>

              <span>
                {isSaving
                  ? "กำลังบันทึก..."
                  : "เพิ่มของชิ้นนี้"}
              </span>

              {!isSaving && (
                <span className="add-item-submit-arrow">
                  →
                </span>
              )}

            </button>

            <p>
              ข้อมูลจะถูกบันทึกไว้ในอุปกรณ์นี้
            </p>

          </div>

        </form>

      </main>


      {/* =======================================================
          IMAGE SOURCE MODAL
      ======================================================= */}

      {imageSourceOpen && (

        <div
          className="add-item-image-modal"
          onClick={() =>
            setImageSourceOpen(false)
          }
        >

          <div
            className="add-item-image-sheet"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="add-item-sheet-handle" />


            <div className="add-item-sheet-header">

              <div>

                <span className="add-item-sheet-kicker">
                  ADD PHOTO
                </span>

                <h2>
                  เพิ่มรูปภาพ
                </h2>

                <p>
                  เลือกวิธีที่ต้องการเพิ่มรูปของคุณ
                </p>

              </div>

              <button
                type="button"
                className="add-item-sheet-close"
                onClick={() =>
                  setImageSourceOpen(false)
                }
                aria-label="ปิด"
              >
                ×
              </button>

            </div>


            {/* =================================================
                PHOTO OPTIONS
            ================================================= */}

            <div className="add-item-photo-options">

              {/* GALLERY */}

              <button
                type="button"
                className="add-item-photo-option"
                onClick={openGallery}
              >

                <div className="add-item-photo-option-icon gallery">
                  <span>▧</span>
                </div>

                <div className="add-item-photo-option-text">

                  <strong>
                    คลังรูปภาพ
                  </strong>

                  <span>
                    เลือกรูปจาก Gallery
                  </span>

                </div>

                <span className="add-item-photo-option-arrow">
                  →
                </span>

              </button>


              {/* CAMERA */}

              <button
                type="button"
                className="add-item-photo-option"
                onClick={openCamera}
              >

                <div className="add-item-photo-option-icon camera">
                  <span>◉</span>
                </div>

                <div className="add-item-photo-option-text">

                  <strong>
                    ถ่ายรูป
                  </strong>

                  <span>
                    ใช้กล้องถ่ายสิ่งของทันที
                  </span>

                </div>

                <span className="add-item-photo-option-arrow">
                  →
                </span>

              </button>


              {/* FILE */}

              <button
                type="button"
                className="add-item-photo-option"
                onClick={openFilePicker}
              >

                <div className="add-item-photo-option-icon file">
                  <span>▱</span>
                </div>

                <div className="add-item-photo-option-text">

                  <strong>
                    เลือกจากไฟล์
                  </strong>

                  <span>
                    เลือกรูปจากไฟล์ในเครื่อง
                  </span>

                </div>

                <span className="add-item-photo-option-arrow">
                  →
                </span>

              </button>

            </div>


            <button
              type="button"
              className="add-item-sheet-cancel"
              onClick={() =>
                setImageSourceOpen(false)
              }
            >
              ยกเลิก
            </button>

          </div>

        </div>

      )}


      {/* =======================================================
          BOTTOM NAV
      ======================================================= */}

      <BottomNav />

    </div>
  );
}