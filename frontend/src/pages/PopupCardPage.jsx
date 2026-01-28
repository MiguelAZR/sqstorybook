import { useContext } from "react";
import { DataContext } from "../context/DataContext";
import PopupCardComp from "../components/Cards/PopupCardComp";
import CodeBlock from "../components/CodeBlock";

const PopupCardPage = () => {
  const { allData } = useContext(DataContext);
  const { dataPopupCardComp } = allData.allDataPopupCardComp;

  return (
    <div className="lm-page">
      <h2 style={{ marginTop: 0 }}>PopupCard</h2>

      <div className="lm-two-col">
        <div className="lm-card">
          <div className="lm-card-body">
            <PopupCardComp
              columns={dataPopupCardComp.columns}
              rows={dataPopupCardComp.rows}
            />
          </div>
        </div>

        <div className="lm-card">
          <CodeBlock
            title="PopupCardComp.jsx"
            language="jsx"
            code={`<PopupCardComp
  columns={columns}
  rows={rows}
/>`}
          />
        </div>
      </div>
    </div>
  );
};

export default PopupCardPage;
