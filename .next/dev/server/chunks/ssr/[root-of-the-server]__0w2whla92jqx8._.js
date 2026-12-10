module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/src/components/ProjectsNavDropdown.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProjectsNavDropdown",
    ()=>ProjectsNavDropdown
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workstreams$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/workstreams.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function ProjectsNavDropdown() {
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        function onClick(e) {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        }
        document.addEventListener('click', onClick);
        return ()=>document.removeEventListener('click', onClick);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        ref: ref,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>setOpen((o)=>!o),
                className: "hover:text-[var(--text)]",
                "aria-haspopup": "true",
                "aria-expanded": open,
                children: "Projects ▾"
            }, void 0, false, {
                fileName: "[project]/src/components/ProjectsNavDropdown.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-0 top-full z-50 mt-2 w-56 rounded-lg border border-[var(--panel-border)] bg-[var(--panel)] py-1 shadow-lg",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workstreams$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WORKSTREAMS"].map((w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: `/projects/${w.slug}`,
                        onClick: ()=>setOpen(false),
                        className: "block px-3 py-2 text-sm text-[var(--text-dim)] hover:bg-white/5 hover:text-[var(--text)]",
                        children: w.name
                    }, w.slug, false, {
                        fileName: "[project]/src/components/ProjectsNavDropdown.tsx",
                        lineNumber: 32,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/ProjectsNavDropdown.tsx",
                lineNumber: 30,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ProjectsNavDropdown.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/lib/workstreams.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WORKSTREAMS",
    ()=>WORKSTREAMS,
    "workstreamByName",
    ()=>workstreamByName,
    "workstreamBySlug",
    ()=>workstreamBySlug
]);
const WORKSTREAMS = [
    {
        slug: 'benefit-central',
        name: 'Benefit Central',
        vaultFolder: 'Benefit Central',
        short: 'BC',
        color: '#2563eb'
    },
    {
        slug: 'optum-assistant',
        name: 'Optum Assistant',
        vaultFolder: 'Optum Assistant',
        short: 'OA',
        color: '#7c3aed'
    },
    {
        slug: 'nextgen-ui',
        name: 'NextGen UI',
        vaultFolder: 'NextGen UI',
        short: 'NG',
        color: '#059669'
    },
    // Display name stays "Operations Portal" (matches vault frontmatter + Stakeholder Routing text),
    // but the vault's folder/filename prefix is the shorter "Ops Portal".
    {
        slug: 'ops-portal',
        name: 'Operations Portal',
        vaultFolder: 'Ops Portal',
        short: 'OPS',
        color: '#d97706'
    },
    {
        slug: 'publicis-sapient',
        name: 'Publicis Sapient',
        vaultFolder: 'Publicis Sapient',
        short: 'PS',
        color: '#e11d48'
    },
    {
        slug: 'personal',
        name: 'Personal',
        vaultFolder: 'Personal',
        short: 'PER',
        color: '#64748b'
    }
];
function workstreamBySlug(slug) {
    return WORKSTREAMS.find((w)=>w.slug === slug);
}
function workstreamByName(name) {
    return WORKSTREAMS.find((w)=>w.name.toLowerCase() === name.toLowerCase());
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0w2whla92jqx8._.js.map