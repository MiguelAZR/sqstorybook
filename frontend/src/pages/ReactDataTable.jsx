import { useContext } from "react";
import { DataContext } from "../context/DataContext";
import ReactDataTableComp from "../components/ReactDataTable/ReactDataTableComp";
import CodeBlock from "../components/CodeBlock";
import "./leaflet-map.css";

export default function ReactDataTable() {
  const { allData } = useContext(DataContext);
  const { dataTableComp, paginationPerPage } = allData.allDataDataTableComp;

  return (
    <div className="lm-page">
      <h2 style={{ marginTop: 0 }}>DataTable</h2>

      <div className="lm-two-col">
        <div className="lm-card">
          <div className="lm-card-body">
            <ReactDataTableComp
              columns={dataTableComp.columns}
              rows={dataTableComp.rows}
              paginationPerPage={paginationPerPage}
            />
          </div>
        </div>

        <div className="lm-card">
          <CodeBlock
            title="ReactDataTableComp.jsx"
            language="jsx"
            code={`<ReactDataTableComp
              columns={columns}
              rows={rows}
              paginationPerPage={paginationPerPage}
            />`}
          />
        </div>
      </div>
    </div>
  );
}
