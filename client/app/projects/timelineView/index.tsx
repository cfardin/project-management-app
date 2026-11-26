// import { useAppSelector } from "@/app/redux";
// import { useGetTasksQuery } from "@/state/api";
// import { DisplayOption, Gantt, ViewMode } from "gantt-task-react";
// import "gantt-task-react/dist/index.css";
// import React, { useMemo, useState } from "react";

// type Props = {
//   id: string;
//   setIsModalNewTaskOpen: (isOpen: boolean) => void;
// };

// type TaskTypeItems = "task" | "milestone" | "project";

// const Timeline = ({ id, setIsModalNewTaskOpen }: Props) => {
//   const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
//   const {
//     data: tasks,
//     error,
//     isLoading,
//   } = useGetTasksQuery({ projectId: Number(id) });

//   const [displayOptions, setDisplayOptions] = useState<DisplayOption>({
//     viewMode: ViewMode.Month,
//     locale: "en-US",
//   });

//   const ganttTasks = useMemo(() => {
//     return (
//       tasks?.map((task) => ({
//         start: new Date(task.startDate as string),
//         end: new Date(task.dueDate as string),
//         name: task.title,
//         id: `Task-${task.id}`,
//         type: "task" as TaskTypeItems,
//         progress: task.points ? (task.points / 10) * 100 : 0,
//         isDisabled: false,
//       })) || []
//     );
//   }, [tasks]);

//   const handleViewModeChange = (
//     event: React.ChangeEvent<HTMLSelectElement>,
//   ) => {
//     setDisplayOptions((prev) => ({
//       ...prev,
//       viewMode: event.target.value as ViewMode,
//     }));
//   };

//   if (isLoading) return <div>Loading...</div>;
//   if (error || !tasks) return <div>An error occurred while fetching tasks</div>;

//   return (
//     <div className="px-4 xl:px-6">
//       <div className="flex flex-wrap items-center justify-between gap-2 py-5">
//         <h1 className="me-2 text-lg font-bold dark:text-white">
//           Project Tasks Timeline
//         </h1>
//         <div className="relative inline-block w-64">
//           <select
//             className="focus:shadow-outline block w-full appearance-none rounded border border-gray-400 bg-white px-4 py-2 pr-8 leading-tight shadow hover:border-gray-500 focus:outline-none dark:border-dark-secondary dark:bg-dark-secondary dark:text-white"
//             value={displayOptions.viewMode}
//             onChange={handleViewModeChange}
//           >
//             <option value={ViewMode.Day}>Day</option>
//             <option value={ViewMode.Week}>Week</option>
//             <option value={ViewMode.Month}>Month</option>
//           </select>
//         </div>
//       </div>

//       <div className="overflow-hidden rounded-md bg-white shadow dark:bg-dark-secondary dark:text-white">
//         <div className="timeline">
//           <Gantt
//             tasks={ganttTasks}
//             {...displayOptions}
//             columnWidth={displayOptions.viewMode === ViewMode.Month ? 150 : 100}
//             listCellWidth="100px"
//             barBackgroundColor={isDarkMode ? "#101214" : "#aeb8c2"}
//             barBackgroundSelectedColor={isDarkMode ? "#000" : "#9ba1a6"}
//           />
//         </div>
//         <div className="px-4 pb-5 pt-1">
//           <button
//             className="flex items-center rounded bg-blue-primary px-3 py-2 text-white hover:bg-blue-600"
//             onClick={() => setIsModalNewTaskOpen(true)}
//           >
//             Add New Task
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Timeline;





import { useGetTasksQuery } from "@/state/api";
import { Gantt, Task as GanttTask, ViewMode } from "gantt-task-react";
import "gantt-task-react/dist/index.css";
import { CalendarRange, Plus } from "lucide-react";
import React, { useMemo, useState } from "react";

type Props = {
  id: string;
  setIsModalNewTaskOpen: (isOpen: boolean) => void;
};

const statusColors: Record<string, { bar: string; selected: string }> = {
  "To Do": { bar: "#60A5FA", selected: "#3B82F6" },
  "Work In Progress": { bar: "#34D399", selected: "#10B981" },
  "Under Review": { bar: "#FBBF24", selected: "#F59E0B" },
  Completed: { bar: "#9CA3AF", selected: "#6B7280" },
};

const viewModes = [
  { label: "Day", value: ViewMode.Day },
  { label: "Week", value: ViewMode.Week },
  { label: "Month", value: ViewMode.Month },
];

const columnWidths: Partial<Record<ViewMode, number>> = {
  [ViewMode.Day]: 60,
  [ViewMode.Week]: 120,
  [ViewMode.Month]: 150,
};

const Timeline = ({ id, setIsModalNewTaskOpen }: Props) => {
  const {
    data: tasks,
    error,
    isLoading,
  } = useGetTasksQuery({ projectId: Number(id) });

  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Month);

  const ganttTasks: GanttTask[] = useMemo(() => {
    return (tasks ?? [])
      .map((task) => {
        if (!task.startDate || !task.dueDate) return null;

        const start = new Date(task.startDate);
        const end = new Date(task.dueDate);

        // skip invalid dates or due date before start date (breaks the chart)
        if (isNaN(start.getTime()) || isNaN(end.getTime()) || end < start) {
          return null;
        }

        const colors = statusColors[task.status ?? ""] ?? statusColors["To Do"];

        return {
          id: `Task-${task.id}`,
          name: task.title,
          type: "task" as const,
          start,
          end,
          progress: task.point ? Math.min((task.point / 10) * 100, 100) : 0,
          isDisabled: true,
          styles: {
            backgroundColor: colors.bar,
            backgroundSelectedColor: colors.selected,
            progressColor: colors.selected,
            progressSelectedColor: colors.selected,
          },
        } as GanttTask;
      })
      .filter((t): t is GanttTask => t !== null)
      .sort((a, b) => a.start.getTime() - b.start.getTime());
  }, [tasks]);

  const skipped = (tasks?.length ?? 0) - ganttTasks.length;

  if (isLoading) return <div className="p-4">Loading...</div>;
  if (error || !tasks)
    return <div className="p-4">An error occurred while fetching tasks</div>;

  return (
    <div className="px-4 pb-8 xl:px-6">
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3 py-5">
        <div>
          <h1 className="text-lg font-bold dark:text-white">Timeline</h1>
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            {ganttTasks.length} scheduled task
            {ganttTasks.length === 1 ? "" : "s"}
            {skipped > 0 && ` · ${skipped} without valid dates`}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* view mode toggle */}
          <div className="flex rounded-lg bg-gray-100 p-1 dark:bg-dark-tertiary">
            {viewModes.map((mode) => (
              <button
                key={mode.value}
                onClick={() => setViewMode(mode.value)}
                className={`rounded-md px-3 py-1 text-sm font-medium transition ${
                  viewMode === mode.value
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-700 dark:text-neutral-400 dark:hover:text-white"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <button
            className="flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            onClick={() => setIsModalNewTaskOpen(true)}
          >
            <Plus size={16} /> Add Task
          </button>
        </div>
      </div>

      {/* chart: stays white in dark mode so the chart text is readable */}
      <div className="overflow-x-auto rounded-xl bg-white p-2 text-gray-900 shadow-sm">
        {ganttTasks.length > 0 ? (
          <Gantt
            tasks={ganttTasks}
            viewMode={viewMode}
            locale="en-US"
            columnWidth={columnWidths[viewMode] ?? 150}
            listCellWidth="140px"
            rowHeight={44}
            headerHeight={50}
            barCornerRadius={6}
            barFill={70}
            fontSize="13"
            todayColor="rgba(59,130,246,0.08)"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 p-12 text-center text-gray-500">
            <CalendarRange size={32} className="text-gray-300" />
            <p>No tasks with valid start and due dates yet.</p>
            <button
              className="mt-2 text-sm font-medium text-blue-600 hover:underline"
              onClick={() => setIsModalNewTaskOpen(true)}
            >
              Add a task
            </button>
          </div>
        )}
      </div>

      {/* legend */}
      <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500 dark:text-neutral-400">
        {Object.entries(statusColors).map(([status, c]) => (
          <span key={status} className="flex items-center gap-1.5">
            <span
              className="inline-block h-3 w-3 rounded-sm"
              style={{ backgroundColor: c.bar }}
            />
            {status}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
