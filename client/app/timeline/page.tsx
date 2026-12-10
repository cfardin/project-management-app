// // "use client";

// // import { useAppSelector } from "@/app/redux";
// // import { useGetProjectsQuery } from "@/state/api";
// // import { DisplayOption, Gantt, ViewMode } from "gantt-task-react";
// // import "gantt-task-react/dist/index.css";
// // import React, { useMemo, useState } from "react";
// // import Header from "../Component/header/Header";

// // type TaskTypeItems = "task" | "milestone" | "project";

// // const Timeline = () => {
// //   const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
// //   const { data: projects, isLoading, isError } = useGetProjectsQuery();

// //   const [displayOptions, setDisplayOptions] = useState<DisplayOption>({
// //     viewMode: ViewMode.Month,
// //     locale: "en-US",
// //   });

// //   const ganttTasks = useMemo(() => {
// //     return (
// //       projects?.map((project) => ({
// //         start: new Date(project.startDate as string),
// //         end: new Date(project.endDate as string),
// //         name: project.name,
// //         id: `Project-${project.id}`,
// //         type: "project" as TaskTypeItems,
// //         progress: 50,
// //         isDisabled: false,
// //       })) || []
// //     );
// //   }, [projects]);

// //   const handleViewModeChange = (
// //     event: React.ChangeEvent<HTMLSelectElement>,
// //   ) => {
// //     setDisplayOptions((prev) => ({
// //       ...prev,
// //       viewMode: event.target.value as ViewMode,
// //     }));
// //   };

// //   if (isLoading) return <div>Loading...</div>;
// //   if (isError || !projects)
// //     return <div>An error occurred while fetching projects</div>;

// //   return (
// //     <div className="max-w-full p-8">
// //       <header className="mb-4 flex items-center justify-between">
// //         <Header name="Projects Timeline" />
// //         <div className="relative inline-block w-64">
// //           <select
// //             className="focus:shadow-outline block w-full appearance-none rounded border border-gray-400 bg-white px-4 py-2 pr-8 leading-tight shadow hover:border-gray-500 focus:outline-none dark:border-dark-secondary dark:bg-dark-secondary dark:text-white"
// //             value={displayOptions.viewMode}
// //             onChange={handleViewModeChange}
// //           >
// //             <option value={ViewMode.Day}>Day</option>
// //             <option value={ViewMode.Week}>Week</option>
// //             <option value={ViewMode.Month}>Month</option>
// //           </select>
// //         </div>
// //       </header>

// //       <div className="overflow-hidden rounded-md bg-white shadow dark:bg-dark-secondary dark:text-white">
// //         <div className="timeline">
// //           <Gantt
// //             tasks={ganttTasks}
// //             {...displayOptions}
// //             columnWidth={displayOptions.viewMode === ViewMode.Month ? 150 : 100}
// //             listCellWidth="100px"
// //             projectBackgroundColor={isDarkMode ? "#101214" : "#1f2937"}
// //             projectProgressColor={isDarkMode ? "#1f2937" : "#aeb8c2"}
// //             projectProgressSelectedColor={isDarkMode ? "#000" : "#9ba1a6"}
// //           />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Timeline;



// "use client";

// import { useAppSelector } from "@/app/redux";
// import { useGetProjectsQuery } from "@/state/api";
// import { Gantt, Task, ViewMode } from "gantt-task-react";
// import "gantt-task-react/dist/index.css";
// import React, { useMemo, useState } from "react";
// import Header from "../Component/header/Header";

// const VIEW_MODES = [
//   { label: "Day", value: ViewMode.Day },
//   { label: "Week", value: ViewMode.Week },
//   { label: "Month", value: ViewMode.Month },
// ];

// const Timeline = () => {
//   const isDarkMode = useAppSelector(
//     (state) => state.global.isDarkMode
//   );

//   const { data: projects, isLoading, isError } = useGetProjectsQuery();

//   const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Month);

//   // Convert projects into Gantt tasks
//   const ganttTasks: Task[] = useMemo(() => {
//     return (
//       projects
//         ?.filter((project) => project.startDate && project.endDate)
//         .map((project) => {
//           const start = new Date(project.startDate as string);
//           const end = new Date(project.endDate as string);

//           return {
//             id: `Project-${project.id}`,
//             name: project.name,
//             type: "task" as const,
//             start,
//             end: end < start ? start : end,
//             progress: 50,
//             isDisabled: true,
//             styles: {
//               backgroundColor: "#3b82f6",
//               backgroundSelectedColor: "#2563eb",
//               progressColor: "#93c5fd",
//               progressSelectedColor: "#60a5fa",
//             },
//           };
//         }) || []
//     );
//   }, [projects]);

//   const totalProjects = projects?.length ?? 0;

//   const scheduledProjects = ganttTasks.length;

//   // Loading state
//   if (isLoading) {
//     return (
//       <div className="flex min-h-[300px] items-center justify-center">
//         <p className="text-sm text-gray-500 dark:text-gray-400">
//           Loading project timeline...
//         </p>
//       </div>
//     );
//   }

//   // Error state
//   if (isError || !projects) {
//     return (
//       <div className="flex min-h-[300px] items-center justify-center">
//         <p className="text-sm text-red-500">
//           Failed to load projects. Please try again.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full space-y-6 p-6 md:p-8">

//       {/* Page Header */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <Header name="Projects Timeline" />
//           <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
//             Overview of your project schedules and deadlines.
//           </p>
//         </div>

//         <div className="flex items-center gap-2 self-start rounded-lg border border-gray-200 bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800">
//           <span className="text-lg font-semibold text-gray-900 dark:text-white">
//             {totalProjects}
//           </span>
//           <span className="text-sm text-gray-500 dark:text-gray-400">
//             Total Projects
//           </span>
//         </div>
//       </div>

//       {/* Timeline Container */}
//       <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">

//         {/* Toolbar */}
//         <div className="flex flex-col gap-3 border-b border-gray-200 px-4 py-4 dark:border-gray-700 sm:flex-row sm:items-center sm:justify-between sm:px-5">

//           <div>
//             <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
//               Project Schedule
//             </h2>
//             <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
//               {scheduledProjects} scheduled projects
//             </p>
//           </div>

//           {/* View Mode Selector */}
//           <div className="flex w-fit items-center rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
//             {VIEW_MODES.map((mode) => (
//               <button
//                 key={mode.value}
//                 onClick={() => setViewMode(mode.value)}
//                 className={`rounded-md px-4 py-2 text-xs font-medium transition-all ${
//                   viewMode === mode.value
//                     ? "bg-white text-blue-600 shadow-sm dark:bg-gray-700 dark:text-blue-400"
//                     : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
//                 }`}
//               >
//                 {mode.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Gantt Chart */}
//         <div className="overflow-x-auto p-3 sm:p-5">

//           {ganttTasks.length === 0 ? (
//             <div className="flex min-h-[280px] flex-col items-center justify-center text-center">

//               <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="26"
//                   height="26"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   className="text-gray-400"
//                 >
//                   <rect x="3" y="4" width="18" height="17" rx="2" />
//                   <path d="M16 2v4M8 2v4M3 10h18" />
//                 </svg>
//               </div>

//               <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
//                 No projects to display
//               </h3>

//               <p className="mt-1 max-w-xs text-xs text-gray-500 dark:text-gray-400">
//                 Projects with start and end dates will appear here.
//               </p>
//             </div>
//           ) : (
//             <div className={isDarkMode ? "rounded-lg bg-gray-900" : "rounded-lg"}>
//               <Gantt
//                 tasks={ganttTasks}
//                 viewMode={viewMode}
//                 locale="en-US"
//                 columnWidth={
//                   viewMode === ViewMode.Month
//                     ? 150
//                     : viewMode === ViewMode.Week
//                     ? 120
//                     : 60
//                 }
//                 listCellWidth="160px"
//                 rowHeight={48}
//                 barCornerRadius={6}
//                 barFill={65}
//                 fontSize="12px"
//                 todayColor={
//                   isDarkMode
//                     ? "rgba(59, 130, 246, 0.12)"
//                     : "rgba(59, 130, 246, 0.07)"
//                 }
//               />
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         {scheduledProjects > 0 && (
//           <div className="border-t border-gray-200 px-5 py-3 dark:border-gray-700">
//             <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
//               <span>
//                 Showing {scheduledProjects} of {totalProjects} projects
//               </span>

//               <span className="flex items-center gap-2">
//                 <span className="h-2 w-2 rounded-full bg-blue-500" />
//                 Project duration
//               </span>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Timeline;


"use client";

import { useGetProjectsQuery } from "@/state/api";
import { Gantt, Task, ViewMode } from "gantt-task-react";
import "gantt-task-react/dist/index.css";
import React, { useMemo, useState } from "react";
import Header from "../Component/header/Header";

const VIEW_MODES = [
  { label: "Day", value: ViewMode.Day, width: 60 },
  { label: "Week", value: ViewMode.Week, width: 120 },
  { label: "Month", value: ViewMode.Month, width: 150 },
];

const Timeline = () => {
  const { data: projects, isLoading, isError } = useGetProjectsQuery();
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Month);

  const tasks: Task[] = useMemo(
    () =>
      (projects ?? [])
        .filter((p) => p.startDate && p.endDate)
        .map((p) => {
          const start = new Date(p.startDate as string);
          const end = new Date(p.endDate as string);
          return {
            id: `Project-${p.id}`,
            name: p.name,
            type: "task" as const,
            start,
            end: end < start ? start : end,
            progress: 0,
            isDisabled: true,
            styles: {
              backgroundColor: "#34d399",
              backgroundSelectedColor: "#34d399",
              progressColor: "#34d399",
              progressSelectedColor: "#34d399",
            },
          };
        }),
    [projects],
  );

  if (isLoading) return <div className="p-8 text-white">Loading...</div>;
  if (isError || !projects)
    return <div className="p-8 text-white">Failed to load projects</div>;

  return (
    <div className="max-w-full px-4 py-6 xl:px-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <Header name="Timeline" />
          <p className="text-sm text-gray-400">{tasks.length} scheduled projects</p>
        </div>

        <div className="flex rounded-lg bg-gray-700/60 p-1">
          {VIEW_MODES.map((m) => (
            <button
              key={m.label}
              onClick={() => setViewMode(m.value)}
              className={`rounded-md px-3 py-1 text-sm ${
                viewMode === m.value
                  ? "bg-white font-medium text-black"
                  : "text-gray-300"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className=" rounded-xl bg-white p-2 text-black">
        {tasks.length === 0 ? (
          <p className="p-10 text-center text-sm text-gray-500">
            No projects with start and end dates.
          </p>
        ) : (
          <Gantt
            tasks={tasks}
            viewMode={viewMode}
            locale="en-US"
            columnWidth={VIEW_MODES.find((m) => m.value === viewMode)!.width}
            listCellWidth="155px"
            rowHeight={44}
            barCornerRadius={6}
            barFill={70}
            fontSize="13px"
          />
        )}
      </div>
    </div>
  );
};

export default Timeline;