import SearchBar from "react-js-search";

const ReactJsSearchComp = ({ setFilteredRows, dataTableComp }) => {
  const onSearchChange = (term, hits) => {
    setFilteredRows(hits);
  };

  const onSearchClick = (term, hits) => {
    setFilteredRows(hits);
  };
  return (
    <SearchBar
      placeHolderText="Buscar..."
      data={dataTableComp}
      onSearchTextChange={onSearchChange}
      onSearchButtonClick={onSearchClick}
    />
  );
};

export default ReactJsSearchComp;
