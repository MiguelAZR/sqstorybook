import formatdata from "../../public/data/formatdata.json";

const getFirstInstance = () => {
  const firstResult = formatdata?.results?.[0];
  const firstContent = firstResult?.extracted?.content?.[0];
  return firstContent?.envelope?.instance ?? null;
};

const normalizeValue = (value) => {
  if (value === null || value === undefined) return "-";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
};

export const getFlexiWindowData = (limit = null) => {
  const instance = getFirstInstance();
  if (!instance) return null;

  const allItems = Object.keys(instance).map((key) => ({
    label: key.toUpperCase().replace(/_/g, " "),
    value: normalizeValue(instance[key]),
  }));

  return {
    entityType: "instance",
    entityTypeDisplay: "Record",
    title:
      instance?.name ||
      instance?.crime_type ||
      instance?.outcome_type ||
      instance?.id ||
      "Record",
    avatar: {
      url: "https://placehold.co/140x140?text=Record",
      alt: "record image",
    },
    items: limit ? allItems.slice(0, limit) : allItems,
  };
};
