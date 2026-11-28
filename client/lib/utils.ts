

export const dataGridSxStyles = (isDarkMode: boolean) => ({
  border: "none",
  backgroundColor: isDarkMode ? "#1d1f21" : "#ffffff",
  color: isDarkMode ? "#d1d5db" : "#1f2937",
  height: "100%",
  "& .MuiDataGrid-main": {
    backgroundColor: isDarkMode ? "#1d1f21" : "#ffffff",
  },
  "& .MuiDataGrid-columnHeader": {
  backgroundColor: isDarkMode ? "#1d1f21" : "#f9fafb",
  color: isDarkMode ? "#e5e7eb" : "#374151",
},
  "& .MuiDataGrid-columnHeaders": {
    backgroundColor: isDarkMode ? "#1d1f21" : "#f9fafb",
    color: isDarkMode ? "#e5e7eb" : "#374151",
    fontWeight: 600,
    borderBottom: `1px solid ${isDarkMode ? "#2d3135" : "#e5e7eb"}`,
    "& .MuiCheckbox-root": {
      color: isDarkMode ? "#a3a3a3" : "#6b7280",
    },
  },
  "& .MuiDataGrid-cell": {
    border: "none",
    color: isDarkMode ? "#d1d5db" : "#1f2937",
    "& .MuiCheckbox-root": {
      color: isDarkMode ? "#a3a3a3" : "#6b7280",
    },
  },
  "& .MuiDataGrid-row": {
    backgroundColor: isDarkMode ? "#1d1f21" : "#ffffff",
    borderBottom: `1px solid ${isDarkMode ? "#2d3135" : "#e5e7eb"}`,
    "&:hover": {
      backgroundColor: isDarkMode ? "#2a2d30" : "#f3f4f6",
    },
    "&.Mui-selected": {
      backgroundColor: isDarkMode ? "#2a2d30" : "#eff6ff",
      "&:hover": {
        backgroundColor: isDarkMode ? "#33363a" : "#dbeafe",
      },
    },
  },
  "& .MuiDataGrid-footerContainer": {
    borderTop: `1px solid ${isDarkMode ? "#2d3135" : "#e5e7eb"}`,
    backgroundColor: isDarkMode ? "#1d1f21" : "#ffffff",
    color: isDarkMode ? "#a3a3a3" : "#6b7280",
  },
  "& .MuiTablePagination-root": {
    color: isDarkMode ? "#a3a3a3" : "#6b7280",
  },
  "& .MuiTablePagination-selectIcon, & .MuiIconButton-root": {
    color: isDarkMode ? "#a3a3a3" : "#6b7280",
  },
  "& .MuiDataGrid-overlay": {
    backgroundColor: isDarkMode ? "#1d1f21" : "#ffffff",
    color: isDarkMode ? "#a3a3a3" : "#6b7280",
  },
});