"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AgGridReact } from "@ag-grid-community/react";
import { ClientSideRowModelModule } from "@ag-grid-community/client-side-row-model";
import { ModuleRegistry } from "@ag-grid-community/core";
import "@ag-grid-community/styles/ag-grid.css";
import "@ag-grid-community/styles/ag-theme-alpine.css";
import "@ag-grid-community/styles/ag-theme-quartz.css";
import { Box, CircularProgress, Typography } from "@mui/material";
import { fetchAllData } from "@/lib/api/fetchAllData";
import { fetchFilteredData } from "@/lib/api/fetchFilteredData";
import { ElectricCar } from "@/types/electricCar";
import { generateColumnDefs } from "@/components/grid/ColumnDefs";
import FilterBar from "@/components/grid/FilterBar";

ModuleRegistry.registerModules([ClientSideRowModelModule]);

const DataGrid: React.FC = () => {
  const [rowData, setRowData] = useState<ElectricCar[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const columnDefs = useMemo(() => generateColumnDefs(), []);

  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchAllData();
        setRowData(data);
      } catch (err) {
        handleError(err, "Failed to load data.");
      } finally {
        setLoading(false);
      }
    };

    loadAllData();
  }, []);

  const handleFilter = async (column: string, criteria: string, value: string) => {
    setLoading(true);
    setError(null);

    try {
      const filterData = {
        column: column,
        criteria: criteria,
        value: value,
      };
      const data = await fetchFilteredData(filterData);
      setRowData(data);
    } catch (err) {
      handleError(err, "Failed to filter data.");
    } finally {
      setLoading(false);
    }
  };

  const handleError = (err: unknown, defaultMessage: string) => {
    if (err instanceof Error) {
      setError(err.message);
    } else {
      setError(defaultMessage);
    }
  };

  if (loading)
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
        <Typography color="error" variant="h6">
          Error: {error}
        </Typography>
      </Box>
    );

  return (
    <Box
      className="ag-theme-quartz-dark"
      sx={{
        height: "600px",
        width: "100%",
        padding: 2,
        // overflow: "hidden",
      }}
    >
      <FilterBar onFilter={handleFilter} />
      <AgGridReact<ElectricCar>
        domLayout="normal"
        rowData={rowData}
        columnDefs={columnDefs}
        pagination={true}
        paginationPageSize={10}
        paginationPageSizeSelector={[10, 25, 50]}
      />
    </Box>
  );
};

export default DataGrid;
