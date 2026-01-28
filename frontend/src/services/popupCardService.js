import formatdata from "../../public/data/formatdata.json";

export const getPopupCardData = () => {
  const instance =
    formatdata?.results?.[0]?.extracted?.content?.[0]?.envelope?.instance ?? {};

  const rows = Object.entries(instance).map(([key, value], index) => ({
    id: `${key}-${index}`,
    column: key,
    value: normalizeValue(value),
  }));

  const columns = [
    {
      name: "Column",
      selector: (row) => row.column,
      sortable: true,
    },
    {
      name: "Value",
      selector: (row) => row.value,
      wrap: true,
    },
  ];

  return {
    columns,
    rows,
  };
};

const normalizeValue = (value) => {
  if (value === null) return "null";
  if (typeof value === "object") return JSON.stringify(value, null, 2);
  return value;
};
