// src/services/flexiwindow.service.js
// ----------------------------------
// Servicio de datos para ReactFlexiWindow
// ----------------------------------

// ------------------------------
// Carga y caché de datos base
// ------------------------------
let CACHE_ROWS = null;

/**
 * Normaliza un resultado del JSON a un "row" plano.
 * Estructura de entrada esperada: json.results[].extracted.content[0].envelope
 */
const toRow = (r) => {
    const env = r?.extracted?.content?.[0]?.envelope;
    const head = env?.headers || {};
    const inst = env?.instance || {};

    return {
        uri: env?.uri || r?.uri,
        date: (inst?.date || "").slice(0, 10),
        category: inst?.crime_type || inst?.name || head?.label || "",
        reported_by: inst?.reported_by || "",
        location: inst?.location || "",
        postcode: inst?.postcode || "",
        town_or_city: inst?.town_or_city || "",
        county: inst?.county || "",
        country: inst?.country || "",
    };
};

/**
 * Carga una sola vez el archivo /data/formatdata.json y lo cachea.
 */
async function loadOnce() {
    if (CACHE_ROWS) return CACHE_ROWS;
    const res = await fetch("/data/formatdata.json");
    if (!res.ok) throw new Error(`No se pudo leer formatdata.json: ${res.status}`);
    const json = await res.json();

    // Soporte tanto para array directo como para objeto con results[]
    const raw = Array.isArray(json) ? json : (json?.results ?? []);
    CACHE_ROWS = raw.map(toRow);
    console.log(`[flexiwindow] Cargadas ${CACHE_ROWS.length} filas`);
    return CACHE_ROWS;
}

// ------------------------------
// Helpers de búsqueda/paginación
// ------------------------------
const SEARCH_KEYS = [
    "date",
    "category",
    "reported_by",
    "location",
    "postcode",
    "town_or_city",
    "county",
    "country",
];

function filterRows(rows, q = "") {
    const t = String(q || "").trim().toLowerCase();
    if (!t) return rows;
    return rows.filter((r) =>
        SEARCH_KEYS.some((k) => String(r[k] ?? "").toLowerCase().includes(t))
    );
}

function paginate(arr, page = 1, pageLength = 10) {
    const start = Math.max((page - 1) * pageLength, 0);
    return arr.slice(start, start + pageLength);
}

// ------------------------------
// Mapeo a "data" para ReactFlexiComp
// ------------------------------

/**
 * Transforma un row en un objeto "data" para ReactFlexiComp.
 * Estructura: { title, body, footer? }
 */
function rowToWindowData(row) {
    const title =
        (row?.category ? `${row.category}` : "Detalle") +
        (row?.date ? ` — ${row.date}` : "");

    const lines = [
        row?.location && `📍 ${row.location}`,
        row?.town_or_city && `🏙️ ${row.town_or_city}`,
        row?.county && `🗺️ ${row.county}`,
        row?.country && `🌎 ${row.country}`,
        row?.reported_by && `👤 Reportado por: ${row.reported_by}`,
        row?.postcode && `🧭 CP: ${row.postcode}`,
        row?.uri && `🔗 URI: ${row.uri}`,
    ]
        .filter(Boolean)
        .join("\n");

    const body = lines || "Sin detalles disponibles.";
    const footer = null; // footer opcional

    return { title, body, footer };
}

/**
 * Construye una “tarjeta” de ventana completa a partir de un row.
 * Devuelve: { id, data, meta }
 */
function rowToCard(row) {
    return {
        id: row.uri || cryptoRandom(),
        data: rowToWindowData(row),
        meta: {
            uri: row.uri,
            date: row.date,
            category: row.category,
            location: row.location,
            town_or_city: row.town_or_city,
            country: row.country,
        },
    };
}

function cryptoRandom() {
    return "id-" + Math.random().toString(36).slice(2, 10);
}

// ------------------------------
// API pública del servicio
// ------------------------------

/**
 * Lista “tarjetas” preparadas para el Flexi Window.
 * @param {Object} opts
 * @param {number} opts.page
 * @param {number} opts.pageLength
 * @param {string} opts.q
 * @returns {Promise<{ items: Array<{id, data, meta}>, total: number }>}
 */
export async function listFlexiCards({ page = 1, pageLength = 10, q = "" } = {}) {
    const all = await loadOnce();
    const filtered = filterRows(all, q);
    const total = filtered.length;
    const pageItems = paginate(filtered, page, pageLength).map(rowToCard);
    return { items: pageItems, total };
}

/**
 * Obtiene una “tarjeta” por su URI (id).
 * @param {string} uri
 * @returns {Promise<{id, data, meta} | null>}
 */
export async function getFlexiCardByUri(uri) {
    if (!uri) return null;
    const all = await loadOnce();
    const row = all.find((r) => r.uri === uri);
    return row ? rowToCard(row) : null;
}

/**
 * Devuelve directamente el objeto `data` (title/body/footer) a partir de un URI.
 * @param {string} uri
 * @returns {Promise<{title: string, body: string, footer: any} | null>}
 */
export async function getWindowDataByUri(uri) {
    const card = await getFlexiCardByUri(uri);
    return card?.data ?? null;
}

/**
 * Búsqueda rápida que regresa solo `data` para usar directo en Flexi Window.
 * @param {string} q
 * @param {number} limit
 * @returns {Promise<Array<{title, body, footer}>>}
 */
export async function searchWindowData(q = "", limit = 5) {
    const { items } = await listFlexiCards({ q, page: 1, pageLength: limit });
    return items.map((c) => c.data);
}

/**
 * Acceso de bajo nivel a las filas tabulares (por si las quieres en una tabla también).
 * @param {Object} opts
 * @param {number} opts.page
 * @param {number} opts.pageLength
 * @param {string} opts.q
 * @returns {Promise<{ rows: Array, total: number }>}
 */
export async function getRowsByPage({ page = 1, pageLength = 30, q = "" } = {}) {
    const all = await loadOnce();
    const filtered = filterRows(all, q);
    const total = filtered.length;
    const rows = paginate(filtered, page, pageLength);
    return { rows, total };
}

// ------------------------------
// (Opcional) columnas tabulares reutilizables
// ------------------------------
export const DEFAULT_COLUMNS = [
    { name: "Fecha", selector: (r) => r.date, sortable: true },
    { name: "Categoría", selector: (r) => r.category, sortable: true },
    { name: "Reportado por", selector: (r) => r.reported_by },
    { name: "Ubicación", selector: (r) => r.location, grow: 2 },
    { name: "Postcode", selector: (r) => r.postcode },
    { name: "Ciudad", selector: (r) => r.town_or_city },
    { name: "Condado", selector: (r) => r.county },
    { name: "País", selector: (r) => r.country },
];
