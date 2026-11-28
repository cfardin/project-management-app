// "use client";

// import Header from "@/app/Component/header/Header";
// import { useAppSelector } from "@/app/redux";
// import { useGetTasksQuery } from "@/state/api";
// // import { DataGrid, GridColDef } from "@mui/x-data-grid";
// import { DataGrid } from "@mui/x-data-grid";
// import type { GridColDef } from "@mui/x-data-grid";
// import { dataGridClassNames, dataGridSxStyles } from "@/lib/utils";


// type Props = {
//   id: string;
//   setIsModalNewTaskOpen: (isOpen: boolean) => void;
// };

// const columns: GridColDef[] = [
//   {
//     field: "title",
//     headerName: "Title",
//     width: 100,
//   },
//   {
//     field: "description",
//     headerName: "Description",
//     width: 200,
//   },
//   {
//     field: "status",
//     headerName: "Status",
//     width: 130,
//     renderCell: (params) => (
//       <span className="inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold leading-5 text-green-800">
//         {params.value}
//       </span>
//     ),
//   },
//   {
//     field: "priority",
//     headerName: "Priority",
//     width: 75,
//   },
//   {
//     field: "tags",
//     headerName: "Tags",
//     width: 130,
//   },
//   {
//     field: "startDate",
//     headerName: "Start Date",
//     width: 130,
//   },
//   {
//     field: "dueDate",
//     headerName: "Due Date",
//     width: 130,
//   },
//   {
//     field: "author",
//     headerName: "Author",
//     width: 150,
//     renderCell: (params) => params.value?.author || "Unknown",
//   },
//   {
//     field: "assignee",
//     headerName: "Assignee",
//     width: 150,
//     renderCell: (params) => params.value?.assignee || "Unassigned",
//   },
// ];

// const TableView = ({ id, setIsModalNewTaskOpen }: Props) => {
//   const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
//   const {
//     data: tasks,
//     error,
//     isLoading,
//   } = useGetTasksQuery({ projectId: Number(id) });

//   if (isLoading) return <div>Loading...</div>;
//   if (error || !tasks) return <div>An error occurred while fetching tasks</div>;

//   return (
//     <div className="h-135 w-full px-4 pb-8 xl:px-6">
//       <div className="pt-5">
//         <Header
//           name="Table"
//           buttonComponent={
//             <button
//               className="flex items-center rounded bg-blue-primary px-3 py-2 text-white hover:bg-blue-600"
//               onClick={() => setIsModalNewTaskOpen(true)}
//             >
//               Add Task
//             </button>
//           }
//           isSmallText
//         />
//       </div>
//       <DataGrid
//         rows={tasks || []}
//         columns={columns}
//         className={dataGridClassNames}
//         sx={dataGridSxStyles(isDarkMode)}
//       />

//     </div>
//   );
// };

// export default TableView;

"use client";

import Header from "@/app/Component/header/Header";
import { useAppSelector } from "@/app/redux";
import { useGetTasksQuery } from "@/state/api";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { dataGridSxStyles } from "@/lib/utils";
import { format } from "date-fns";

type Props = {
  id: string;
  setIsModalNewTaskOpen: (isOpen: boolean) => void;
};

const TableView = ({ id, setIsModalNewTaskOpen }: Props) => {
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
  const { data: tasks, error, isLoading } = useGetTasksQuery({ projectId: Number(id) });

  const badge = (value: string) => {
    const colors: Record<string, string> = {
      "To Do": isDarkMode ? "bg-blue-500/20 text-blue-300" : "bg-blue-100 text-blue-700",
      "Work In Progress": isDarkMode ? "bg-yellow-500/20 text-yellow-300" : "bg-yellow-100 text-yellow-700",
      "Under Review": isDarkMode ? "bg-purple-500/20 text-purple-300" : "bg-purple-100 text-purple-700",
      Completed: isDarkMode ? "bg-green-500/20 text-green-300" : "bg-green-100 text-green-700",
    };
    return (
      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[value] ?? ""}`}>
        {value}
      </span>
    );
  };

  const columns: GridColDef[] = [
    { field: "title", headerName: "Title", flex: 1, minWidth: 140 },
    { field: "description", headerName: "Description", flex: 1.5, minWidth: 200 },
    { field: "status", headerName: "Status", width: 150, renderCell: (p) => badge(p.value) },
    { field: "priority", headerName: "Priority", width: 100 },
    { field: "tags", headerName: "Tags", width: 120 },
    {
      field: "startDate",
      headerName: "Start Date",
      width: 120,
      valueFormatter: (value) => (value ? format(new Date(value), "MMM d, yyyy") : "—"),
    },
    {
      field: "dueDate",
      headerName: "Due Date",
      width: 120,
      valueFormatter: (value) => (value ? format(new Date(value), "MMM d, yyyy") : "—"),
    },
    {
      field: "author",
      headerName: "Author",
      width: 140,
      valueGetter: (_value, row) => row.author?.username ?? "Unknown",
    },
    {
      field: "assignee",
      headerName: "Assignee",
      width: 140,
      valueGetter: (_value, row) => row.assignee?.username ?? "Unassigned",
    },
  ];

  if (isLoading) return <div className="p-4 text-gray-500 dark:text-gray-400">Loading...</div>;
  if (error || !tasks)
    return <div className="p-4 text-gray-500 dark:text-gray-400">An error occurred while fetching tasks</div>;

  return (
    <div className="flex h-full w-full flex-col gap-4 px-4 pb-8 pt-5 xl:px-6">
      <Header
        name="Table"
        buttonComponent={
          <button
            className="flex items-center gap-1.5 rounded-lg bg-blue-primary px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600"
            onClick={() => setIsModalNewTaskOpen(true)}
          >
            Add Task
          </button>
        }
        isSmallText
      />

      <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-gray-200 shadow-sm dark:border-stroke-dark">
        <DataGrid
          rows={tasks}
          columns={columns}
          getRowId={(row) => row.id}
          sx={dataGridSxStyles(isDarkMode)}
          pageSizeOptions={[10, 25, 50]}
          initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
          disableRowSelectionOnClick
          checkboxSelection
        />
      </div>
    </div>
  );
};

export default TableView;