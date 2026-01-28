import DataTable from "react-data-table-component";

const PopupCardComp = ({ columns, rows }) => {
  return (
    <DataTable
      columns={columns}
      data={rows}
      keyField="id"
      dense
      striped
      highlightOnHover
      responsive
    />
  );
};

export default PopupCardComp;
