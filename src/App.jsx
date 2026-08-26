import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Items from "./pages/Items";
import Search from "./pages/Search";
import Profile from "./pages/Profile";
import AddItem from "./pages/AddItem";
import StorageDetail from "./pages/StorageDetail";
import ItemDetail from "./pages/ItemDetail";
import History from "./pages/History";

function PageTransition() {
  const location = useLocation();

  const getPageIndex = (pathname) => {
    if (pathname === "/") return 0;
    if (pathname.startsWith("/items")) return 1;
    if (pathname.startsWith("/add")) return 2;
    if (pathname.startsWith("/search")) return 3;
    if (pathname.startsWith("/profile")) return 4;

    return 0;
  };

  const pageIndex = getPageIndex(location.pathname);

  return (
    <div
      key={location.pathname}
      className="page-transition"
      style={{
        "--page-index": pageIndex,
      }}
    >
      <Routes location={location}>
        <Route path="/" element={<Home />} />

        <Route path="/items" element={<Items />} />

        <Route path="/search" element={<Search />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/add" element={<AddItem />} />

        <Route
          path="/storage/:id"
          element={<StorageDetail />}
        />

        <Route
          path="/item/:id"
          element={<ItemDetail />}
        />
        <Route
          path="/history"
          element={<History />}
        />

      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PageTransition />
    </BrowserRouter>
  );
}