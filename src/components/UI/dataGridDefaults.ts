/** Shared layout defaults for MUI X DataGrid on heavy dashboard views. */
export const SAAS_DATA_GRID_HEIGHT_PX = 400;

export const saasDataGridCommonProps = {
  autoHeight: false as const,
  disableRowSelectionOnClick: true,
  pageSizeOptions: [5, 10, 25, 50, 100] as const,
  initialState: {
    pagination: { paginationModel: { pageSize: 5, page: 0 } },
  },
  slotProps: {
    toolbar: { showQuickFilter: true },
  },
} as const;
