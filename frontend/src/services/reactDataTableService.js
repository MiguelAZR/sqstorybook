import formatdata from "../../public/data/formatdata.json";

export const getDataTableData = () => {
  const rows = (formatdata.results ?? []).flatMap((result) =>
    (result?.extracted?.content ?? []).map((c, index) => {
      const instance = c?.envelope?.instance ?? {};
      return {
        id: instance.id ?? `row-${index}`,
        ...instance,
      };
    })
  );

  const columns =
    rows.length > 0
      ? Object.keys(rows[0]).map((key) => ({
          name: key,
          sortable: true,
          selector: (row) => {
            const value = row[key];
            if (value === null || value === undefined) return "";
            if (typeof value === "object") return JSON.stringify(value);
            return value;
          },
        }))
      : [];

  return {
    columns,
    rows,
  };
};
