import { useContext } from "react";
import { DataContext } from "../context/DataContext";

import CodeBlock from "../components/CodeBlock";
import ReactFlexiWindowComp from "../components/ReactFlexiWindow/ReactFlexiWindowComp";

const ReactFlexiWindowPage = () => {
  const { allData } = useContext(DataContext);
  const { dataFlexiWindowComp } = allData.allDataFlexiWindowComp;

  return (
    <div className="lm-page">
      <h2 style={{ marginTop: 0 }}>ReactFlexiWindow</h2>

      <div className="lm-two-col">
        <div className="lm-card">
          <div className="lm-card-body">
            <ReactFlexiWindowComp
              entityTypeDisplay={dataFlexiWindowComp.entityTypeDisplay}
              title={dataFlexiWindowComp.title}
              avatar={dataFlexiWindowComp.avatar}
              items={dataFlexiWindowComp.items}
            />
          </div>
        </div>

        <div className="lm-card">
          <CodeBlock
            title="ReactFlexiWindowComp.jsx"
            language="jsx"
            code={`<ReactFlexiWindowComp
  entityTypeDisplay={entityTypeDisplay}
  title={title}
  avatar={avatar}
  items={items}
/>`}
          />
        </div>
      </div>
    </div>
  );
};

export default ReactFlexiWindowPage;
