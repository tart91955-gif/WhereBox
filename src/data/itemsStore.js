const STORAGE_KEY = "wherebox_items";

const defaultItems = [
  {
    id: 1,
    icon: "🎧",
    image: "",
    name: "หูฟัง Bluetooth",
    storage: "My Desk",
    category: "อุปกรณ์ไอที",
    note: "บนโต๊ะทำงาน",
    date: "เพิ่มวันนี้",
    createdAt: "",
  },

  {
    id: 2,
    icon: "🔑",
    image: "",
    name: "กุญแจสำรอง",
    storage: "Bedroom",
    category: "ของใช้ทั่วไป",
    note: "ลิ้นชักโต๊ะข้างเตียง",
    date: "เมื่อวาน",
    createdAt: "",
  },

  {
    id: 3,
    icon: "📷",
    image: "",
    name: "กล้องถ่ายรูป",
    storage: "Closet",
    category: "อุปกรณ์ไอที",
    note: "ชั้นบนสุด",
    date: "2 วันที่แล้ว",
    createdAt: "",
  },

  {
    id: 4,
    icon: "🎮",
    image: "",
    name: "จอยเกม",
    storage: "My Desk",
    category: "เกม",
    note: "ตู้ข้างโต๊ะ",
    date: "3 วันที่แล้ว",
    createdAt: "",
  },

  {
    id: 5,
    icon: "👟",
    image: "",
    name: "รองเท้าผ้าใบ",
    storage: "Closet",
    category: "เสื้อผ้า",
    note: "กล่องรองเท้าใบที่ 2",
    date: "5 วันที่แล้ว",
    createdAt: "",
  },

  {
    id: 6,
    icon: "📚",
    image: "",
    name: "หนังสือเรียน",
    storage: "Bedroom",
    category: "หนังสือ",
    note: "ชั้นหนังสือด้านซ้าย",
    date: "1 สัปดาห์ที่แล้ว",
    createdAt: "",
  },
];


/* ============================================================
   LISTENERS
============================================================ */

const listeners = new Set();


function notifyItemsChanged() {
  listeners.forEach((listener) => {
    try {
      listener();
    } catch (error) {
      console.error(
        "WHEREBOX listener error:",
        error
      );
    }
  });

  /*
    แจ้งทุก component ในแอป
    ว่าข้อมูล Items มีการเปลี่ยน
  */
  window.dispatchEvent(
    new CustomEvent("wherebox-items-changed")
  );
}


/* ============================================================
   NORMALIZE ITEM
   รองรับข้อมูลเก่าจาก localStorage
============================================================ */

function normalizeItem(item = {}) {
  return {
    id: item.id ?? Date.now(),

    icon:
      item.icon ||
      "📦",

    image:
      typeof item.image === "string"
        ? item.image
        : "",

    name:
      typeof item.name === "string"
        ? item.name
        : "",

    storage:
      item.storage ||
      "Bedroom",

    category:
      item.category ||
      "ของใช้ทั่วไป",

    note:
      typeof item.note === "string"
        ? item.note
        : "",

    date:
      item.date ||
      "เพิ่มวันนี้",

    createdAt:
      item.createdAt ||
      "",
  };
}


/* ============================================================
   NORMALIZE ITEMS
============================================================ */

function normalizeItems(items) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items.map(normalizeItem);
}


/* ============================================================
   SUBSCRIBE
============================================================ */

export function subscribeToItems(listener) {
  if (typeof listener !== "function") {
    return () => {};
  }

  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}


/* ============================================================
   GET ITEMS
============================================================ */

export function getItems() {
  try {
    const saved =
      localStorage.getItem(STORAGE_KEY);

    /*
      ถ้ายังไม่มีข้อมูล
      สร้าง Default Items
    */

    if (!saved) {
      const normalizedDefaults =
        normalizeItems(defaultItems);

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(normalizedDefaults)
      );

      return normalizedDefaults;
    }


    const parsed =
      JSON.parse(saved);


    if (!Array.isArray(parsed)) {
      throw new Error(
        "WHEREBOX items data is not an array"
      );
    }


    return normalizeItems(parsed);

  } catch (error) {

    console.error(
      "WHEREBOX: ไม่สามารถอ่านข้อมูล Items ได้:",
      error
    );

    /*
      ถ้า localStorage มีปัญหา
      ยังคืน default data ให้หน้าเว็บทำงานต่อ
    */

    return normalizeItems(defaultItems);
  }
}


/* ============================================================
   SAVE ITEMS
============================================================ */

function saveItems(items) {
  try {

    const normalizedItems =
      normalizeItems(items);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(normalizedItems)
    );

    notifyItemsChanged();

    return normalizedItems;

  } catch (error) {

    console.error(
      "WHEREBOX: ไม่สามารถบันทึก Items ได้:",
      error
    );


    /*
      QuotaExceededError
      มักเกิดจาก localStorage เต็ม
      โดยเฉพาะถ้าเก็บรูปเยอะ
    */

    if (
      error?.name ===
      "QuotaExceededError"
    ) {
      throw new Error(
        "พื้นที่จัดเก็บเต็ม กรุณาลบ Item หรือรูปภาพบางรายการก่อน"
      );
    }

    throw error;
  }
}


/* ============================================================
   ADD ITEM
============================================================ */

export function addItem(item = {}) {

  const items =
    getItems();


  const newItem = normalizeItem({

    id: Date.now(),

    icon: "📦",

    image: "",

    name: "",

    storage: "Bedroom",

    category: "ของใช้ทั่วไป",

    note: "",

    date: "เพิ่มวันนี้",

    createdAt:
      new Date().toISOString(),

    ...item,
  });


  const updatedItems = [
    newItem,
    ...items,
  ];


  saveItems(updatedItems);


  return newItem;
}


/* ============================================================
   UPDATE ITEM
============================================================ */

export function updateItem(
  id,
  updatedData = {}
) {

  const items =
    getItems();


  const updatedItems =
    items.map((item) => {

      if (
        Number(item.id) !==
        Number(id)
      ) {
        return item;
      }


      return normalizeItem({
        ...item,
        ...updatedData,

        /*
          ID ต้องเป็นของเดิม
        */
        id: item.id,
      });
    });


  saveItems(updatedItems);


  return updatedItems;
}


/* ============================================================
   DELETE ITEM
============================================================ */

export function deleteItem(id) {

  const items =
    getItems();


  const updatedItems =
    items.filter(
      (item) =>
        Number(item.id) !==
        Number(id)
    );


  saveItems(updatedItems);


  return updatedItems;
}


/* ============================================================
   GET ITEM BY ID
============================================================ */

export function getItemById(id) {

  const items =
    getItems();


  return items.find(
    (item) =>
      Number(item.id) ===
      Number(id)
  );
}


/* ============================================================
   CLEAR ALL ITEMS
============================================================ */

export function clearItems() {

  localStorage.removeItem(
    STORAGE_KEY
  );


  notifyItemsChanged();
}


/* ============================================================
   GET ITEM COUNT
============================================================ */

export function getItemCount() {
  return getItems().length;
}


/* ============================================================
   STORAGE EVENT
   รองรับหลาย Tab
============================================================ */

window.addEventListener(
  "storage",
  (event) => {

    if (
      event.key !==
      STORAGE_KEY
    ) {
      return;
    }


    listeners.forEach(
      (listener) => {

        try {
          listener();
        } catch (error) {
          console.error(
            "WHEREBOX storage listener error:",
            error
          );
        }

      }
    );
  }
);


/* ============================================================
   INTERNAL APP EVENT
============================================================ */

window.addEventListener(
  "wherebox-items-changed",
  () => {

    /*
      ไม่ต้อง dispatch ซ้ำ
      เพราะ notifyItemsChanged()
      จัดการ listeners ไปแล้ว
    */

  }
);