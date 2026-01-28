import { useState } from "react";
import { DataContext } from "./DataContext";

import { getDataTableData } from "../services/reactDataTableService";
import { getFlexiWindowData } from "../services/reactFlexiWindowService";
import { getPopupCardData } from "../services/popupCardService";

export const DataProvider = ({ children }) => {
  /** ReactDataTableComp start **/
  const [dataTableComp] = useState(getDataTableData());
  const [paginationPerPage] = useState(10);
  /** ReactDataTableComp end **/

  /** ReactFlexiWindowComp start **/
  // Cambia el número entero según la cantidad de propiedades que quieras mostrar.
  const [dataFlexiWindowComp] = useState(getFlexiWindowData(5));
  /** ReactFlexiWindowComp end **/

  /** PopupCardComp start **/
  const [dataPopupCardComp] = useState(getPopupCardData());
  /** PopupCardComp end **/

  //labeled range
  const [values, setValues] = useState([50]);
  const [valuesTwoThumbs, setValuesTwoThumbs] = useState([0,50]);
  const rtl = false;
  const STEP = 0.1;
  const MIN = 0;
  const MAX = 100;

  const allData = {
    allDataDataTableComp: {
      dataTableComp,
      paginationPerPage,
    },
    allDataFlexiWindowComp: {
      dataFlexiWindowComp,
    },
    allDataPopupCardComp: {
      dataPopupCardComp,
    },
    allDataLabeledRange: {
      values,
      setValues,
      valuesTwoThumbs,
      setValuesTwoThumbs,
      rtl,
      STEP,
      MIN,
      MAX,
    },
  };

  return (
    <DataContext.Provider value={{ allData }}>{children}</DataContext.Provider>
  );
};
