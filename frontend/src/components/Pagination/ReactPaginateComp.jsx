import ReactPaginate from "react-paginate";
import "./ReactPaginateComp.css";

const ReactPaginateComp = ({
  filteredRows,
  paginationPerPage,
  setCurrentPage,
}) => {
  const pageCount = Math.ceil(filteredRows.length / paginationPerPage);

  const handlePageClick = (event) => {
    setCurrentPage(event.selected);
  };

  return (
    <ReactPaginate
      pageCount={pageCount}
      onPageChange={handlePageClick}
      breakLabel="..."
      nextLabel="›"
      previousLabel="‹"
      containerClassName="react-paginate"
      activeClassName="selected"
      disabledClassName="disabled"
      renderOnZeroPageCount={null}
    />
  );
};

export default ReactPaginateComp;
