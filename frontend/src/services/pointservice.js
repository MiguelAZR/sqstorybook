// src/services/pointservice.js
// Lee /data/formatdata.json (en public/) y expone puntos { lat, lng } paginados.

let CACHE = null;

/**
 * Convierte un item (estilo MarkLogic u objeto plano) a { lat, lng }.
 * - Para ML: instance.geometry.coordinates = [lng, lat]
 * - Fallback: { instance: { lat, lng } } o { lat, lng } directo
 */
const toPoint = (r = {}) => {
    // MarkLogic: extracted -> content[0] -> envelope -> instance -> geometry.coordinates
    const env = r?.extracted?.content?.[0]?.envelope;
    const inst = env?.instance ?? r?.instance ?? r;

    // 1) geometry.coordinates: [lng, lat]
    const coords = inst?.geometry?.coordinates;
    const lng1 = Number(coords?.[0]);
    const lat1 = Number(coords?.[1]);
    if (Number.isFinite(lat1) && Number.isFinite(lng1)) {
        return { lat: lat1, lng: lng1 };
    }

    // 2) plano: { lat, lng }
    const lat2 = Number(inst?.lat ?? r?.lat);
    const lng2 = Number(inst?.lng ?? r?.lng);
    if (Number.isFinite(lat2) && Number.isFinite(lng2)) {
        return { lat: lat2, lng: lng2 };
    }

    return null; // descarta si no hay coordenadas válidas
};

async function loadOnce() {
    if (CACHE) return CACHE;
    const res = await fetch("/data/formatdata.json");
    if (!res.ok) throw new Error(`No se pudo leer formatdata.json: ${res.status}`);
    const json = await res.json();
    CACHE = (json?.results ?? []).map(toPoint).filter(Boolean);
    return CACHE;
}

/**
 * Paginación simple en memoria.
 */
export async function getPointsByPage({ page = 1, pageLength = 200 } = {}) {
    const all = await loadOnce();
    const total = all.length;
    const start = (page - 1) * pageLength;
    const points = all.slice(start, start + pageLength);
    return { points, total };
}

/**
 * Variante tipo MarkLogic con start/pageLength (start es 1-based).
 */
export async function getPoints({ start = 1, pageLength = 200 } = {}) {
    const all = await loadOnce();
    const s = Math.max(1, Number(start)) - 1; // a 0-based
    const points = all.slice(s, s + pageLength);
    return { points, total: all.length };
}
