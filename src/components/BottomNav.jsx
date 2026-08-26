import { useLocation, useNavigate } from "react-router-dom";

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      label: "Home",
      icon: "⌂",
      path: "/",
    },
    {
      label: "Items",
      icon: "▣",
      path: "/items",
    },
    {
      label: "",
      icon: "＋",
      path: "/add",
      add: true,
    },
    {
      label: "Search",
      icon: "⌕",
      path: "/search",
    },
    {
      label: "Profile",
      icon: "♙",
      path: "/profile",
    },
  ];

  const getActiveIndex = () => {
    if (location.pathname === "/") {
      return 0;
    }

    if (location.pathname.startsWith("/items")) {
      return 1;
    }

    if (location.pathname.startsWith("/add")) {
      return 2;
    }

    if (location.pathname.startsWith("/search")) {
      return 3;
    }

    if (location.pathname.startsWith("/profile")) {
      return 4;
    }

    return 0;
  };

  const activeIndex = getActiveIndex();

  return (
    <nav className="bottom-nav">
      <div className="nav-inner">
        {navItems.map((item, index) => {
          const isActive = activeIndex === index;

          if (item.add) {
            return (
              <button
                key={item.path}
                type="button"
                className="nav-add-button"
                onClick={() => navigate(item.path)}
                aria-label="Add item"
              >
                <span className="nav-add-icon">
                  {item.icon}
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.path}
              type="button"
              className={`nav-item ${
                isActive ? "active" : ""
              }`}
              onClick={() => navigate(item.path)}
              aria-label={item.label}
            >
              <span className="nav-item-inner">
                <span className="nav-icon">
                  {item.icon}
                </span>

                <span className="nav-label">
                  {item.label}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}