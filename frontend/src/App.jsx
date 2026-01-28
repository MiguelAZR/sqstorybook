import { useEffect, useState } from "react";

import { DataProvider } from "./context/DataProvider.jsx";

import Header from "./app/components/layout/Header.jsx";
import Sidebar from "./app/components/layout/Sidebar.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import ReactDataTable from "./pages/ReactDataTable.jsx";
import {LondonShapesPage} from "./pages/Leaflet/LondonShapesPage"
import {MexicoCityPage} from "./pages/Leaflet/MexicoCityPage.jsx"

import {
  AccidentsMapComp,
  CovidMap,
  HeatMap3DMapComp,
  EarthquakeMapComp,
  ArcMapComp
} from "./components";

import {
  LineBarAreaComposedChart,
  SimpleLineChart,
  SimpleRadarChart,
  SimpleRadialBarChart,
  SimpleTreeMap,
  SimpleCommentsComp,
  NestedCommentsComp,
  Labeled,
  LabeledTwoThumbs,
} from "./components";
import ReactFlexiWindowPage from "./pages/ReactFlexiWindowPage.jsx";
import PopupCardPage from "./pages/PopupCardPage.jsx";

export default function App() {
  // Drawer móvil
  const [drawerOpen, setDrawerOpen] = useState(false);
  // Colapsado desktop
  const [collapsed, setCollapsed] = useState(false);
  // Ruta simple
  const [active, setActive] = useState("dashboard");

  // Bloquea scroll cuando el drawer está abierto
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
  }, [drawerOpen]);

  const Page = {
    dashboard: <Dashboard />,



    "maps/provider/mexicomap": <MexicoCityPage />,
    "maps/provider/shapesmap": <LondonShapesPage />,

    "maps/provider/accidentsmap": <AccidentsMapComp />,
    "maps/provider/covidmap": <CovidMap />,
    "maps/provider/heatmap3d": <HeatMap3DMapComp />,
    "maps/provider/earthquakemap": <EarthquakeMapComp />,
    "maps/provider/arcmap": <ArcMapComp />,

    "charts/linebarareacomposedchart": <LineBarAreaComposedChart />,
    "charts/simpelinechart": <SimpleLineChart />,
    "charts/simpleradarchart": <SimpleRadarChart />,
    "charts/simpleradialbarchart": <SimpleRadialBarChart />,
    "charts/simpletreemap": <SimpleTreeMap />,

    "comments/simple-comments": <SimpleCommentsComp />,
    "comments/nested-comments": <NestedCommentsComp />,

    "tables/data-table": <ReactDataTable />,

    "range/labeled": <Labeled />,
    "range/labeledtwothumbs": <LabeledTwoThumbs />,

    "cards/reactflexiwindow": <ReactFlexiWindowPage />,
    "cards/popupcard": <PopupCardPage />,
  }[active];

  return (
    <DataProvider>
      <div className={`app ${collapsed ? "collapsed" : ""}`}>
        <Header
          onToggleDrawer={() => setDrawerOpen((v) => !v)}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />
        <Sidebar
          isDrawerOpen={drawerOpen}
          setDrawerOpen={setDrawerOpen}
          active={active}
          setActive={setActive}
        />
        <main className="content" aria-live="polite">
          {Page}
        </main>
      </div>
    </DataProvider>
  );
}
