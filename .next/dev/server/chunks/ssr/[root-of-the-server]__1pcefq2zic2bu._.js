module.exports = [
(()=>{"use strict";return[
"[project]/src/app/(frontend)/projects/[slug]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "default",
    ()=>ProjectPage,
    "revalidate",
    ()=>revalidate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payload$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/payload.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MilestoneView$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/MilestoneView.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TasksSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/TasksSection.tsx [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payload$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payload$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
const revalidate = 30;
async function ProjectPage({ params }) {
    const { slug } = await params;
    const payload = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payload$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPayloadClient"])();
    const projectResult = await payload.find({
        collection: 'projects',
        where: {
            slug: {
                equals: slug
            }
        },
        limit: 1
    });
    const project = projectResult.docs[0];
    if (!project) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const where = {
        project: {
            equals: project.id
        }
    };
    const [milestones, tasks, decisions, questions, risks, resources, statusReports] = await Promise.all([
        payload.find({
            collection: 'milestones',
            where,
            limit: 100,
            sort: 'horizon'
        }),
        payload.find({
            collection: 'tasks',
            where,
            limit: 200,
            sort: 'priority'
        }),
        payload.find({
            collection: 'decisions',
            where,
            limit: 100,
            sort: '-date'
        }),
        payload.find({
            collection: 'open-questions',
            where,
            limit: 100
        }),
        payload.find({
            collection: 'risks',
            where,
            limit: 100
        }),
        payload.find({
            collection: 'resources',
            where,
            limit: 100
        }),
        payload.find({
            collection: 'status-reports',
            where,
            limit: 5,
            sort: '-createdDate'
        })
    ]);
    const milestoneItems = milestones.docs.map((m)=>({
            id: m.id,
            title: m.title,
            horizon: m.horizon,
            status: m.status,
            rationale: m.rationale
        }));
    const pmProjectResult = await payload.find({
        collection: 'pm-projects',
        where: {
            project: {
                equals: project.id
            }
        },
        limit: 1
    });
    const pmProject = pmProjectResult.docs[0];
    const pmTasksResult = pmProject ? await payload.find({
        collection: 'pm-tasks',
        where: {
            pmProject: {
                equals: pmProject.id
            }
        },
        limit: 500
    }) : null;
    const pmTaskItems = (pmTasksResult?.docs || []).map((t)=>({
            id: t.id,
            title: t.title,
            status: t.status,
            priority: t.priority,
            due: t.due,
            assignees: t.assignees
        }));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "space-y-10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-2xl font-semibold",
                                children: project.name
                            }, void 0, false, {
                                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                lineNumber: 58,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RagLabel"], {
                                rag: project.ragStatus
                            }, void 0, false, {
                                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    project.vision && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 max-w-3xl text-[var(--text-dim)]",
                        children: project.vision
                    }, void 0, false, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 61,
                        columnNumber: 28
                    }, this),
                    project.headline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm",
                        children: project.headline
                    }, void 0, false, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 62,
                        columnNumber: 30
                    }, this),
                    project.weeklyRecipients && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-xs text-[var(--text-dim)]",
                        children: [
                            "Weekly report recipients: ",
                            project.weeklyRecipients
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 64,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SectionTitle"], {
                        children: "Timeline & milestones"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MilestoneView$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MilestoneView"], {
                        milestones: milestoneItems
                    }, void 0, false, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TasksSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TasksSection"], {
                    tasks: tasks.docs.map((t)=>({
                            id: t.id,
                            title: t.title,
                            priority: t.priority,
                            status: t.status,
                            owner: t.owner,
                            captured: t.captured,
                            sourceLabel: t.sourceLabel,
                            sourceUri: t.sourceUri
                        })),
                    pmTasks: pmTaskItems
                }, void 0, false, {
                    fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "grid grid-cols-1 gap-6 lg:grid-cols-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Card"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SectionTitle"], {
                                children: "Risks"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                lineNumber: 91,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "space-y-2",
                                children: [
                                    risks.docs.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "text-sm",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Badge"], {
                                                    tone: r.status === 'flagged' ? 'danger' : 'default',
                                                    children: r.status
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                                    lineNumber: 95,
                                                    columnNumber: 17
                                                }, this),
                                                ' ',
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "ml-1",
                                                    children: r.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                                    lineNumber: 96,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, r.id, true, {
                                            fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                            lineNumber: 94,
                                            columnNumber: 15
                                        }, this)),
                                    risks.docs.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EmptyState"], {
                                        children: "No risks synced."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                        lineNumber: 99,
                                        columnNumber: 41
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                lineNumber: 92,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Card"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SectionTitle"], {
                                children: "Open questions"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                lineNumber: 104,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "space-y-2",
                                children: [
                                    questions.docs.map((q)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "text-sm",
                                            children: [
                                                q.question,
                                                q.raisedBy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[var(--text-dim)]",
                                                    children: [
                                                        " — raised by ",
                                                        q.raisedBy
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                                    lineNumber: 109,
                                                    columnNumber: 32
                                                }, this)
                                            ]
                                        }, q.id, true, {
                                            fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                            lineNumber: 107,
                                            columnNumber: 15
                                        }, this)),
                                    questions.docs.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EmptyState"], {
                                        children: "No open questions synced."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                        lineNumber: 112,
                                        columnNumber: 45
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                lineNumber: 105,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Card"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SectionTitle"], {
                                children: "Decision log"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                lineNumber: 117,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "space-y-2",
                                children: [
                                    decisions.docs.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "text-sm",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[var(--text-dim)]",
                                                    children: d.date
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                                    lineNumber: 121,
                                                    columnNumber: 17
                                                }, this),
                                                " — ",
                                                d.decision,
                                                d.needsNathan && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Badge"], {
                                                    tone: "danger",
                                                    children: "needs you"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                                    lineNumber: 123,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, d.id, true, {
                                            fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                            lineNumber: 120,
                                            columnNumber: 15
                                        }, this)),
                                    decisions.docs.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EmptyState"], {
                                        children: "No decisions synced."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                        lineNumber: 127,
                                        columnNumber: 45
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                lineNumber: 118,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                lineNumber: 89,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SectionTitle"], {
                        children: "Resources, documentation & research"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
                        children: [
                            resources.docs.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Card"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs uppercase text-[var(--text-dim)]",
                                            children: r.category
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                            lineNumber: 137,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-medium",
                                            children: r.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                            lineNumber: 138,
                                            columnNumber: 15
                                        }, this),
                                        r.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-1 text-sm text-[var(--text-dim)]",
                                            children: r.description
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                            lineNumber: 139,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, r.id, true, {
                                    fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                    lineNumber: 136,
                                    columnNumber: 13
                                }, this)),
                            resources.docs.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EmptyState"], {
                                children: "No resources synced yet."
                            }, void 0, false, {
                                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                lineNumber: 142,
                                columnNumber: 43
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 134,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SectionTitle"], {
                        children: "Recent status reports"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: [
                            statusReports.docs.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Card"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-2 flex items-center justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-medium",
                                                    children: s.period
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                                    lineNumber: 152,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RagLabel"], {
                                                    rag: s.rag
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                                    lineNumber: 153,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                            lineNumber: 151,
                                            columnNumber: 15
                                        }, this),
                                        s.headline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm",
                                            children: s.headline
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                            lineNumber: 155,
                                            columnNumber: 30
                                        }, this)
                                    ]
                                }, s.id, true, {
                                    fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                    lineNumber: 150,
                                    columnNumber: 13
                                }, this)),
                            statusReports.docs.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EmptyState"], {
                                children: "No status reports synced yet."
                            }, void 0, false, {
                                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                                lineNumber: 158,
                                columnNumber: 47
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                        lineNumber: 148,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(frontend)/projects/[slug]/page.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/collections/Decisions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Decisions",
    ()=>Decisions
]);
const Decisions = {
    slug: 'decisions',
    admin: {
        useAsTitle: 'decision',
        defaultColumns: [
            'decision',
            'project',
            'date',
            'status'
        ]
    },
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'decision',
            type: 'textarea',
            required: true
        },
        {
            name: 'project',
            type: 'relationship',
            relationTo: 'projects',
            required: true,
            index: true
        },
        {
            name: 'date',
            type: 'text'
        },
        {
            name: 'owner',
            type: 'text'
        },
        {
            name: 'status',
            type: 'text'
        },
        {
            name: 'affectedWork',
            type: 'text'
        },
        {
            name: 'needsNathan',
            type: 'checkbox',
            defaultValue: false
        },
        {
            name: 'sourcePath',
            type: 'text',
            admin: {
                readOnly: true
            }
        }
    ]
};
}),
"[project]/src/collections/Files.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Files",
    ()=>Files
]);
const Files = {
    slug: 'files',
    admin: {
        useAsTitle: 'title',
        defaultColumns: [
            'title',
            'type',
            'project'
        ]
    },
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'title',
            type: 'text',
            required: true
        },
        {
            name: 'type',
            type: 'select',
            required: true,
            options: [
                {
                    label: 'AI Skill',
                    value: 'ai-skill'
                },
                {
                    label: 'Plugin',
                    value: 'plugin'
                },
                {
                    label: 'Deliverable',
                    value: 'deliverable'
                },
                {
                    label: 'Slide Deck',
                    value: 'slide-deck'
                },
                {
                    label: 'Document',
                    value: 'document'
                },
                {
                    label: 'Link',
                    value: 'link'
                }
            ]
        },
        {
            name: 'project',
            type: 'relationship',
            relationTo: 'projects'
        },
        {
            name: 'description',
            type: 'textarea'
        },
        {
            name: 'url',
            type: 'text'
        },
        {
            name: 'path',
            type: 'text'
        }
    ]
};
}),
"[project]/src/collections/Milestones.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Milestones",
    ()=>Milestones
]);
const Milestones = {
    slug: 'milestones',
    admin: {
        useAsTitle: 'title',
        defaultColumns: [
            'title',
            'project',
            'horizon',
            'status'
        ]
    },
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'title',
            type: 'text',
            required: true
        },
        {
            name: 'project',
            type: 'relationship',
            relationTo: 'projects',
            required: true,
            index: true
        },
        {
            name: 'horizon',
            type: 'select',
            required: true,
            options: [
                {
                    label: 'Now',
                    value: 'now'
                },
                {
                    label: 'Next',
                    value: 'next'
                },
                {
                    label: 'Later / opportunity',
                    value: 'later'
                }
            ]
        },
        {
            name: 'status',
            type: 'text'
        },
        {
            name: 'rationale',
            type: 'textarea'
        },
        {
            name: 'dueDate',
            type: 'date'
        },
        {
            name: 'sourcePath',
            type: 'text',
            admin: {
                readOnly: true
            }
        }
    ]
};
}),
"[project]/src/collections/OpenQuestions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OpenQuestions",
    ()=>OpenQuestions
]);
const OpenQuestions = {
    slug: 'open-questions',
    admin: {
        useAsTitle: 'question',
        defaultColumns: [
            'question',
            'project',
            'status'
        ]
    },
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'question',
            type: 'textarea',
            required: true
        },
        {
            name: 'project',
            type: 'relationship',
            relationTo: 'projects',
            required: true,
            index: true
        },
        {
            name: 'raisedBy',
            type: 'text'
        },
        {
            name: 'likelySource',
            type: 'text'
        },
        {
            name: 'status',
            type: 'text',
            defaultValue: 'Open'
        },
        {
            name: 'sourcePath',
            type: 'text',
            admin: {
                readOnly: true
            }
        }
    ]
};
}),
"[project]/src/collections/PmProjects.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PmProjects",
    ()=>PmProjects
]);
const PmProjects = {
    slug: 'pm-projects',
    admin: {
        useAsTitle: 'title'
    },
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'pmId',
            type: 'text',
            required: true,
            unique: true,
            admin: {
                readOnly: true
            }
        },
        {
            name: 'title',
            type: 'text',
            required: true
        },
        {
            name: 'description',
            type: 'textarea'
        },
        {
            name: 'color',
            type: 'text'
        },
        {
            name: 'icon',
            type: 'text'
        },
        {
            name: 'project',
            type: 'relationship',
            relationTo: 'projects',
            admin: {
                description: 'Matching dashboard project, if names align'
            }
        }
    ]
};
}),
"[project]/src/collections/PmTasks.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PmTasks",
    ()=>PmTasks
]);
const PmTasks = {
    slug: 'pm-tasks',
    admin: {
        useAsTitle: 'title',
        defaultColumns: [
            'title',
            'pmProject',
            'status',
            'priority'
        ]
    },
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'pmId',
            type: 'text',
            required: true,
            unique: true,
            admin: {
                readOnly: true
            }
        },
        {
            name: 'pmProject',
            type: 'relationship',
            relationTo: 'pm-projects',
            required: true,
            index: true
        },
        {
            name: 'title',
            type: 'text',
            required: true
        },
        {
            name: 'description',
            type: 'textarea'
        },
        {
            name: 'status',
            type: 'select',
            required: true,
            defaultValue: 'todo',
            options: [
                {
                    label: 'To Do',
                    value: 'todo'
                },
                {
                    label: 'In Progress',
                    value: 'in-progress'
                },
                {
                    label: 'In Review',
                    value: 'review'
                },
                {
                    label: 'Done',
                    value: 'done'
                },
                {
                    label: 'Blocked',
                    value: 'blocked'
                },
                {
                    label: 'Cancelled',
                    value: 'cancelled'
                }
            ]
        },
        {
            name: 'priority',
            type: 'select',
            required: true,
            defaultValue: 'medium',
            options: [
                {
                    label: 'Critical',
                    value: 'critical'
                },
                {
                    label: 'High',
                    value: 'high'
                },
                {
                    label: 'Medium',
                    value: 'medium'
                },
                {
                    label: 'Low',
                    value: 'low'
                }
            ]
        },
        {
            name: 'due',
            type: 'text'
        },
        {
            name: 'assignees',
            type: 'text',
            hasMany: true
        },
        {
            name: 'tags',
            type: 'text',
            hasMany: true
        }
    ]
};
}),
"[project]/src/collections/Projects.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Projects",
    ()=>Projects
]);
const Projects = {
    slug: 'projects',
    admin: {
        useAsTitle: 'name',
        defaultColumns: [
            'name',
            'ragStatus',
            'headline'
        ]
    },
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'name',
            type: 'text',
            required: true,
            unique: true
        },
        {
            name: 'slug',
            type: 'text',
            required: true,
            unique: true,
            admin: {
                description: 'Matches the workstream slug, e.g. benefit-central'
            }
        },
        {
            name: 'vision',
            type: 'textarea'
        },
        {
            name: 'ragStatus',
            type: 'select',
            defaultValue: 'unknown',
            options: [
                {
                    label: 'Green',
                    value: 'green'
                },
                {
                    label: 'Amber',
                    value: 'amber'
                },
                {
                    label: 'Red',
                    value: 'red'
                },
                {
                    label: 'Unknown',
                    value: 'unknown'
                }
            ]
        },
        {
            name: 'headline',
            type: 'textarea'
        },
        {
            name: 'decisionsNeeded',
            type: 'textarea'
        },
        {
            name: 'topRisk',
            type: 'textarea'
        },
        {
            name: 'weeklyRecipients',
            type: 'text'
        },
        {
            name: 'vaultPath',
            type: 'text',
            admin: {
                description: 'Source path in the Obsidian vault'
            }
        },
        {
            name: 'lastSyncedAt',
            type: 'date',
            admin: {
                readOnly: true
            }
        }
    ]
};
}),
"[project]/src/collections/Resources.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Resources",
    ()=>Resources
]);
const Resources = {
    slug: 'resources',
    admin: {
        useAsTitle: 'title',
        defaultColumns: [
            'title',
            'category',
            'project'
        ]
    },
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'title',
            type: 'text',
            required: true
        },
        {
            name: 'scope',
            type: 'select',
            required: true,
            defaultValue: 'project',
            options: [
                {
                    label: 'Project-specific',
                    value: 'project'
                },
                {
                    label: 'Cross-project documentation hub',
                    value: 'global'
                }
            ]
        },
        {
            name: 'project',
            type: 'relationship',
            relationTo: 'projects',
            admin: {
                condition: (data)=>data?.scope === 'project'
            }
        },
        {
            name: 'category',
            type: 'select',
            options: [
                // project-scoped categories
                {
                    label: 'Research — Personas',
                    value: 'personas'
                },
                {
                    label: 'Research — Assumptions',
                    value: 'assumptions'
                },
                {
                    label: 'Research — Feature Concepts',
                    value: 'feature-concepts'
                },
                {
                    label: 'Research — Historical Context',
                    value: 'historical-context'
                },
                {
                    label: 'Research — Market & Trend',
                    value: 'market-trend'
                },
                {
                    label: 'Research — Competitive',
                    value: 'competitive'
                },
                {
                    label: 'Requirements',
                    value: 'requirements'
                },
                {
                    label: 'Metrics',
                    value: 'metrics'
                },
                {
                    label: 'Launch Readiness',
                    value: 'launch-readiness'
                },
                {
                    label: 'General Resource',
                    value: 'general'
                },
                // global documentation-hub categories
                {
                    label: 'AIDLC',
                    value: 'aidlc'
                },
                {
                    label: 'SDLC',
                    value: 'sdlc'
                },
                {
                    label: 'Claude Skills',
                    value: 'claude-skills'
                },
                {
                    label: 'M365 Copilot Skills',
                    value: 'm365-copilot-skills'
                },
                {
                    label: 'M365 Copilot Agents',
                    value: 'm365-copilot-agents'
                },
                {
                    label: 'GitHub Copilot',
                    value: 'github-copilot'
                },
                {
                    label: 'Figma Skills',
                    value: 'figma-skills'
                },
                {
                    label: 'Figma Plugins',
                    value: 'figma-plugins'
                },
                {
                    label: 'Optum Design System',
                    value: 'optum-design-system'
                }
            ]
        },
        {
            name: 'description',
            type: 'textarea'
        },
        {
            name: 'path',
            type: 'text',
            admin: {
                description: 'Local filesystem path (vault/Documents) if applicable'
            }
        },
        {
            name: 'url',
            type: 'text',
            admin: {
                description: 'External link (SharePoint, Figma, etc.) if applicable'
            }
        },
        {
            name: 'sourcePath',
            type: 'text',
            admin: {
                readOnly: true
            }
        }
    ]
};
}),
"[project]/src/collections/Risks.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Risks",
    ()=>Risks
]);
const Risks = {
    slug: 'risks',
    admin: {
        useAsTitle: 'title',
        defaultColumns: [
            'title',
            'project',
            'status'
        ]
    },
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'title',
            type: 'textarea',
            required: true
        },
        {
            name: 'project',
            type: 'relationship',
            relationTo: 'projects',
            required: true,
            index: true
        },
        {
            name: 'status',
            type: 'select',
            defaultValue: 'flagged',
            options: [
                {
                    label: 'Flagged',
                    value: 'flagged'
                },
                {
                    label: 'Mitigated',
                    value: 'mitigated'
                },
                {
                    label: 'Closed',
                    value: 'closed'
                }
            ]
        },
        {
            name: 'sourceReportPeriod',
            type: 'text',
            admin: {
                description: 'Status report period this risk was last mentioned in'
            }
        },
        {
            name: 'sourcePath',
            type: 'text',
            admin: {
                readOnly: true
            }
        }
    ]
};
}),
"[project]/src/collections/StakeholderRouting.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StakeholderRouting",
    ()=>StakeholderRouting
]);
const StakeholderRouting = {
    slug: 'stakeholder-routing',
    admin: {
        useAsTitle: 'report'
    },
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'report',
            type: 'text',
            required: true
        },
        {
            name: 'project',
            type: 'relationship',
            relationTo: 'projects'
        },
        {
            name: 'recipients',
            type: 'textarea'
        }
    ]
};
}),
"[project]/src/collections/StatusReports.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StatusReports",
    ()=>StatusReports
]);
const StatusReports = {
    slug: 'status-reports',
    admin: {
        useAsTitle: 'period',
        defaultColumns: [
            'project',
            'period',
            'rag',
            'createdDate'
        ]
    },
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'project',
            type: 'relationship',
            relationTo: 'projects',
            required: true,
            index: true
        },
        {
            name: 'period',
            type: 'text',
            required: true
        },
        {
            name: 'createdDate',
            type: 'date'
        },
        {
            name: 'rag',
            type: 'select',
            options: [
                {
                    label: 'Green',
                    value: 'green'
                },
                {
                    label: 'Amber',
                    value: 'amber'
                },
                {
                    label: 'Red',
                    value: 'red'
                },
                {
                    label: 'Unknown',
                    value: 'unknown'
                }
            ]
        },
        {
            name: 'recipients',
            type: 'text'
        },
        {
            name: 'headline',
            type: 'textarea'
        },
        {
            name: 'progressThisWeek',
            type: 'textarea'
        },
        {
            name: 'decisionsMade',
            type: 'textarea'
        },
        {
            name: 'decisionsNeededText',
            type: 'textarea'
        },
        {
            name: 'completed',
            type: 'textarea'
        },
        {
            name: 'inProgressNext',
            type: 'textarea'
        },
        {
            name: 'risksBlockers',
            type: 'textarea'
        },
        {
            name: 'asks',
            type: 'textarea'
        },
        {
            name: 'rawMarkdown',
            type: 'textarea',
            admin: {
                readOnly: true
            }
        },
        {
            name: 'sourcePath',
            type: 'text',
            admin: {
                readOnly: true
            }
        }
    ]
};
}),
"[project]/src/collections/Tasks.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Tasks",
    ()=>Tasks
]);
const Tasks = {
    slug: 'tasks',
    admin: {
        useAsTitle: 'title',
        defaultColumns: [
            'title',
            'project',
            'priority',
            'status',
            'owner',
            'due'
        ]
    },
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'title',
            type: 'text',
            required: true
        },
        {
            name: 'project',
            type: 'relationship',
            relationTo: 'projects',
            required: true,
            index: true
        },
        {
            name: 'itemType',
            type: 'select',
            defaultValue: 'task',
            options: [
                {
                    label: 'Task',
                    value: 'task'
                },
                {
                    label: 'Request',
                    value: 'request'
                }
            ]
        },
        {
            name: 'priority',
            type: 'select',
            options: [
                {
                    label: 'P1',
                    value: 'P1'
                },
                {
                    label: 'P2',
                    value: 'P2'
                },
                {
                    label: 'P3',
                    value: 'P3'
                }
            ]
        },
        {
            name: 'status',
            type: 'text'
        },
        {
            name: 'owner',
            type: 'text'
        },
        {
            name: 'due',
            type: 'text',
            admin: {
                description: 'Kept as free text — vault dates are often partial ("2026-07") or "—"'
            }
        },
        {
            name: 'needsNathan',
            type: 'checkbox',
            defaultValue: false
        },
        {
            name: 'sourcePath',
            type: 'text',
            admin: {
                readOnly: true
            }
        },
        {
            name: 'captured',
            type: 'text',
            admin: {
                description: 'Date the task was captured from a meeting, or entered manually in Obsidian'
            }
        },
        {
            name: 'sourceLabel',
            type: 'text',
            admin: {
                description: 'Meeting name the task was captured from, or "Manual entry"'
            }
        },
        {
            name: 'sourceUri',
            type: 'text',
            admin: {
                description: 'obsidian:// link to the originating meeting note, if any'
            }
        }
    ]
};
}),
"[project]/src/collections/Users.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Users",
    ()=>Users
]);
const Users = {
    slug: 'users',
    admin: {
        useAsTitle: 'email'
    },
    auth: true,
    access: {
        read: ()=>true
    },
    fields: [
        {
            name: 'role',
            type: 'select',
            defaultValue: 'owner',
            options: [
                {
                    label: 'Owner (full access)',
                    value: 'owner'
                },
                {
                    label: 'Viewer (read-only)',
                    value: 'viewer'
                }
            ]
        }
    ]
};
}),
"[project]/src/components/MilestoneView.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MilestoneView",
    ()=>MilestoneView
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const MilestoneView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call MilestoneView() from the server but MilestoneView is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/MilestoneView.tsx", "MilestoneView");
}),
"[project]/src/components/MilestoneView.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MilestoneView$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/MilestoneView.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MilestoneView$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/components/TasksSection.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TasksSection",
    ()=>TasksSection
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const TasksSection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call TasksSection() from the server but TasksSection is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/TasksSection.tsx", "TasksSection");
}),
"[project]/src/components/TasksSection.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TasksSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/TasksSection.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TasksSection$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/components/ui.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Badge",
    ()=>Badge,
    "Card",
    ()=>Card,
    "EmptyState",
    ()=>EmptyState,
    "RagDot",
    ()=>RagDot,
    "RagLabel",
    ()=>RagLabel,
    "SectionTitle",
    ()=>SectionTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
function Card({ children, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `rounded-xl border border-[var(--panel-border)] bg-[var(--panel)] p-5 ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
function SectionTitle({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
        className: "mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--text-dim)]",
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 14,
        columnNumber: 10
    }, this);
}
function RagDot({ rag }) {
    const cls = rag && [
        'green',
        'amber',
        'red'
    ].includes(rag) ? `rag-${rag}` : 'rag-unknown';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `rag-dot ${cls}`
    }, void 0, false, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 19,
        columnNumber: 10
    }, this);
}
function RagLabel({ rag }) {
    const cls = rag && [
        'green',
        'amber',
        'red'
    ].includes(rag) ? `rag-${rag}` : 'rag-unknown';
    const label = rag ? rag.charAt(0).toUpperCase() + rag.slice(1) : 'Unknown';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `inline-flex items-center gap-1.5 text-xs font-medium ${cls}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(RagDot, {
                rag: rag
            }, void 0, false, {
                fileName: "[project]/src/components/ui.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            " ",
            label
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
function Badge({ children, tone = 'default' }) {
    const toneClass = tone === 'warn' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' : tone === 'danger' ? 'bg-red-500/10 text-red-400 border-red-500/30' : 'bg-white/5 text-[var(--text-dim)] border-[var(--panel-border)]';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${toneClass}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
function EmptyState({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "text-sm text-[var(--text-dim)]",
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ui.tsx",
        lineNumber: 47,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/lib/payload.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "getPayloadClient",
    ()=>getPayloadClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$payload$2e$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/payload.config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$payload$29$__ = __turbopack_context__.i("[externals]/payload [external] (payload, esm_import, [project]/node_modules/payload)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$payload$2e$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$payload$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$payload$2e$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$payload$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
let cached = null;
function getPayloadClient() {
    if (!cached) {
        cached = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$payload$29$__["getPayload"])({
            config: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$payload$2e$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
        });
    }
    return cached;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/payload.config.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$payloadcms$2f$db$2d$sqlite__$5b$external$5d$__$2840$payloadcms$2f$db$2d$sqlite$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$payloadcms$2f$db$2d$sqlite$29$__ = __turbopack_context__.i("[externals]/@payloadcms/db-sqlite [external] (@payloadcms/db-sqlite, esm_import, [project]/node_modules/@payloadcms/db-sqlite)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$payloadcms$2f$richtext$2d$lexical$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@payloadcms/richtext-lexical/dist/index.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$payload$29$__ = __turbopack_context__.i("[externals]/payload [external] (payload, esm_import, [project]/node_modules/payload)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$url__$5b$external$5d$__$28$url$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/url [external] (url, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/Users.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Projects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/Projects.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Milestones$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/Milestones.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Tasks$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/Tasks.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Decisions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/Decisions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$OpenQuestions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/OpenQuestions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Risks$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/Risks.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$StatusReports$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/StatusReports.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Resources$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/Resources.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Files$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/Files.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$StakeholderRouting$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/StakeholderRouting.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$PmProjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/PmProjects.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$PmTasks$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/collections/PmTasks.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$payloadcms$2f$db$2d$sqlite__$5b$external$5d$__$2840$payloadcms$2f$db$2d$sqlite$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$payloadcms$2f$db$2d$sqlite$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$payloadcms$2f$richtext$2d$lexical$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$payload$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$payloadcms$2f$db$2d$sqlite__$5b$external$5d$__$2840$payloadcms$2f$db$2d$sqlite$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$payloadcms$2f$db$2d$sqlite$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$payloadcms$2f$richtext$2d$lexical$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$payload$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
var __TURBOPACK__import$2e$meta__ = {
    get url () {
        return __turbopack_context__.F("src/payload.config.ts");
    },
    env: {
        DEV: true,
        PROD: false,
        MODE: "development",
        BASE_URL: "/",
        SSR: true
    }
};
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const filename = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$url__$5b$external$5d$__$28$url$2c$__cjs$29$__["fileURLToPath"])(__TURBOPACK__import$2e$meta__.url);
const dirname = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].dirname(filename);
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$payload$29$__["buildConfig"])({
    serverURL: ("TURBOPACK compile-time value", "http://localhost:3000"),
    admin: {
        user: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Users"].slug,
        meta: {
            titleSuffix: ' — OptumRx Experience Dashboard'
        }
    },
    collections: [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Users"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Projects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Projects"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Milestones$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Milestones"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Tasks$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Tasks"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Decisions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Decisions"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$OpenQuestions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["OpenQuestions"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Risks$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Risks"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$StatusReports$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["StatusReports"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Resources$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Resources"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$Files$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Files"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$StakeholderRouting$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["StakeholderRouting"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$PmProjects$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PmProjects"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$collections$2f$PmTasks$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PmTasks"]
    ],
    editor: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$payloadcms$2f$richtext$2d$lexical$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["lexicalEditor"])(),
    secret: process.env.PAYLOAD_SECRET || '',
    typescript: {
        outputFile: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(dirname, 'payload-types.ts')
    },
    db: (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$payloadcms$2f$db$2d$sqlite__$5b$external$5d$__$2840$payloadcms$2f$db$2d$sqlite$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$payloadcms$2f$db$2d$sqlite$29$__["sqliteAdapter"])({
        client: {
            url: process.env.DATABASE_URI || 'file:./payload.db'
        }
    })
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
]})(),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[project]/src/app/(frontend)/projects/[slug]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/(frontend)/projects/[slug]/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1pcefq2zic2bu._.js.map