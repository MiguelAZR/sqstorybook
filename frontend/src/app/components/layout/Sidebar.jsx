import { useState } from "react";

const MENU = [
  { key: "dashboard", label: "Dashboard", icon: "🏠" },

  {
    key: "maps",
    label: "Maps",
    icon: "📊",
    children: [
  
      { key: "maps/provider/mexicomap", label: "LeafletMexicoCityMap" },
      { key: "maps/provider/shapesmap", label: "LeafletLondonShapesMap" },

      { key: "maps/provider/accidentsmap", label: "AccidentsDeckMap" },
      { key: "maps/provider/covidmap", label: "CovidDeckMap" },
      { key: "maps/provider/heatmap3d", label: "HeatMap3DMap" },
      { key: "maps/provider/earthquakemap", label: "EarthquakeMap" },
      { key: "maps/provider/arcmap", label: "ArcMap" },
    ],
  },

  {
    key: "charts",
    label: "Garphs",
    icon: "📈",
    children: [
      {
        key: "charts/linebarareacomposedchart",
        label: "LineBarAreaComposedChart",
      },
      { key: "charts/simpelinechart", label: "SimpleLineChart" },
      { key: "charts/simpleradarchart", label: "SimpleRadarChart" },
      { key: "charts/simpleradialbarchart", label: "SimpleRadialBarChart" },
      { key: "charts/simpletreemap", label: "SimpleTreeMap" },
    ],
  },

  {
    key: "comments",
    label: "Comments",
    icon: "💬",
    children: [
      { key: "comments/simple-comments", label: "SimpleComments" },
      { key: "comments/nested-comments", label: "NestedComments" },
    ],
  },

  {
    key: "range",
    label: "Labeled Range",
    icon: "🎚️",
    children: [
      { key: "range/labeled", label: "Labeled" },
      { key: "range/labeledtwothumbs", label: "LabeledTwoThumbs" },
    ],
  },
  /*
       {
           key: "story",
           label: "Story",
           icon: "📖",
           children: [
               { key: "story/recharts", label: "Recharts Storybook" },
           ],
       },*/

  {
    key: "tables",
    label: "Tables",
    icon: "🧩",
    children: [{ key: "tables/data-table", label: "DataTable" }],
  },

  {
    key: "cards",
    label: "Cards",
    icon: "💳",
    children: [
      { key: "cards/reactflexiwindow", label: "ReactFlexiWindow" },
      { key: "cards/popupcard", label: "PopupCard" },
    ],
  },
  /*
        {
            key: "settings",
            label: "Ajustes",
            icon: "⚙️",
            children: [
                { key: "settings/profile", label: "Perfil" },
                { key: "settings/prefs", label: "Preferencias" },
            ],
        },*/
];

export default function Sidebar({
  isDrawerOpen,
  setDrawerOpen,
  active,
  setActive,
}) {
  // categorías expandidas (guardamos keys de grupos)
  const [openGroups, setOpenGroups] = useState(new Set(["maps"])); // abre alguna por defecto

  const toggleGroup = (key) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const handleSelect = (key) => {
    localStorage.clear();
    localStorage.setItem("sidebar-active", key);
    console.log("Selected sidebar item:", key);
    setActive(key);
    setDrawerOpen(false);
    // si seleccionas un hijo, aseguramos que su grupo quede abierto
    const group = key.split("/")[0];
    setOpenGroups((prev) => new Set(prev).add(group));
  };

  return (
    <>
      {/* overlay en móvil */}
      <div
        className={`overlay ${isDrawerOpen ? "show" : ""}`}
        onClick={() => setDrawerOpen(false)}
      />

      <aside
        className={`sidebar ${isDrawerOpen ? "open" : ""}`}
        aria-label="Navegación principal"
      >
        <button
          className="iconbtn close"
          onClick={() => setDrawerOpen(false)}
          aria-label="Cerrar menú"
        >
          ✕
        </button>

        <ul className="nav" role="menu">
          {MENU.map((item) => {
            const isGroup =
              Array.isArray(item.children) && item.children.length > 0;

            // Item sin hijos
            if (!isGroup) {
              return (
                <li key={item.key} role="none">
                  <a
                    role="menuitem"
                    href="#"
                    className={active === item.key ? "active" : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelect(item.key);
                    }}
                  >
                    <span className="ic" aria-hidden>
                      {item.icon}
                    </span>
                    <span className="lbl">{item.label}</span>
                  </a>
                </li>
              );
            }

            // Grupo con hijos
            const expanded = openGroups.has(item.key);

            return (
              <li key={item.key}>
                <button
                  type="button"
                  className={`group ${expanded ? "open" : ""}`}
                  aria-expanded={expanded}
                  onClick={() => toggleGroup(item.key)}
                >
                  <span className="ic" aria-hidden>
                    {item.icon}
                  </span>
                  <span className="lbl">{item.label}</span>
                  <span className="chev" aria-hidden>
                    ▾
                  </span>
                </button>

                <ul className={`submenu ${expanded ? "show" : ""}`}>
                  {item.children.map((child) => (
                    <li key={child.key}>
                      <a
                        href="#"
                        role="menuitem"
                        className={active === child.key ? "active" : ""}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelect(child.key);
                        }}
                      >
                        <span className="ic child" aria-hidden>
                          •
                        </span>
                        <span className="lbl">{child.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
}
