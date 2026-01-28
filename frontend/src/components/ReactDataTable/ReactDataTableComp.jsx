import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import ReactJsSearchComp from "../Search/ReactJsSearchComp";
import ReactPaginateComp from "../Pagination/ReactPaginateComp";

const ReactDataTableComp = ({ columns, rows, paginationPerPage }) => {
  const [filteredRows, setFilteredRows] = useState(rows);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => setCurrentPage(0), 0);
    return () => clearTimeout(timeout);
  }, [filteredRows]);

  const start = currentPage * paginationPerPage;
  const end = start + paginationPerPage;
  const paginatedRows = filteredRows.slice(start, end);

  const ExpandedComponent = ({ data }) => (
    <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
      {JSON.stringify(data, null, 2)}
    </pre>
  );

  const handleRows = ({ selectedRows }) => {
    console.log("selected rows:", selectedRows);
  };

  return (
    <div>
      <ReactJsSearchComp
        setFilteredRows={setFilteredRows}
        dataTableComp={rows}
      />

      <DataTable
        title="MarkLogic"
        columns={columns}
        data={paginatedRows}
        keyField="id"
        selectableRows
        onSelectedRowsChange={handleRows}
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        responsive
      />

      <ReactPaginateComp
        filteredRows={filteredRows}
        paginationPerPage={paginationPerPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default ReactDataTableComp;
