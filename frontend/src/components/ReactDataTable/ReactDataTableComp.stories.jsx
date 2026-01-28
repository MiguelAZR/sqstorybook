// import React, { useMemo, useState, useCallback } from "react";
// import { ReactDataTableComp } from "./ReactDataTableComp";

// const withTallContainer = (Story) => (
//     <div style={{ height: "80vh", padding: 16, background: "#f6f7fb" }}>
//         <Story />
//     </div>
// );

// 👇 default export OBLIGATORIO
// export default {
//     title: "Components/ReactDataTableComp",
//     component: ReactDataTableComp,
//     decorators: [withTallContainer],
//     args: { title: "Demo DataTable", bodyHeight: "calc(80vh - 150px)" },
// };

// const makeRows = (n = 25) =>
//     Array.from({ length: n }).map((_, i) => ({
//         id: i + 1,
//         title: `Item ${i + 1}`,
//         category: ["A", "B", "C"][i % 3],
//         location: `CDMX ${i + 1}`,
//         date: new Date(2025, 0, 1 + i).toISOString(),
//         uri: `urn:item:${i + 1}`,
//         lat: 19.4 + i * 0.001,
//         lng: -99.1 - i * 0.001,
//     }));

// export const ClientSide = (args) => {
//     const data = useMemo(() => makeRows(57), []);
//     return (
//         <ReactDataTableComp
//             {...args}
//             server={false}
//             data={data}
//             searchableKeys={["title", "category", "location", "date", "id", "uri"]}
//         />
//     );
// };

// export const ServerSide = (args) => {
//     const all = useMemo(() => makeRows(123), []);
//     const [page, setPage] = useState(1);
//     const [perPage, setPerPage] = useState(args.perPage ?? 10);
//     const [searchQuery, setSearchQuery] = useState("");
//     const [loading, setLoading] = useState(false);

//     const current = useMemo(() => {
//         const q = searchQuery.trim().toLowerCase();
//         const filtered = q
//             ? all.filter((r) =>
//                 ["title", "category", "location", "uri", "id"].some((k) =>
//                     String(r[k]).toLowerCase().includes(q)
//                 )
//             )
//             : all;
//         const start = (page - 1) * perPage;
//         return { rows: filtered.slice(start, start + perPage), total: filtered.length };
//     }, [all, page, perPage, searchQuery]);

//     const onChangePage = useCallback((p) => {
//         setLoading(true);
//         setTimeout(() => { setPage(p); setLoading(false); }, 200);
//     }, []);

//     const onChangePerPage = useCallback((pp) => {
//         setLoading(true);
//         setTimeout(() => { setPerPage(pp); setPage(1); setLoading(false); }, 200);
//     }, []);

//     return (
//         <ReactDataTableComp
//             {...args}
//             title="Server mode (simulado)"
//             server
//             loading={loading}
//             data={current.rows}
//             totalRows={current.total}
//             page={page}
//             perPage={perPage}
//             onChangePage={onChangePage}
//             onChangePerPage={onChangePerPage}
//             searchQuery={searchQuery}
//             onSearchChange={setSearchQuery}
//             searchableKeys={["title", "category", "location", "id", "uri"]}
//         />
//     );
// };
// ServerSide.args = { perPage: 10 };
