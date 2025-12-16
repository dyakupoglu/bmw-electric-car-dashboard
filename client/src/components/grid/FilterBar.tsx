import React, { useState } from "react";
import { Box, Select, MenuItem, TextField, Button } from "@mui/material";

interface FilterBarProps {
  onFilter: (column: string, criteria: string, value: string) => void;
}

const columnOptions = [
  { field: "Brand", headerName: "Brand", type: "string" },
  { field: "Model", headerName: "Model", type: "string" },
  { field: "AccelSec", headerName: "Acceleration (0-100 km/h) (s)", type: "number" },
  { field: "TopSpeed_KmH", headerName: "Top Speed (km/h)", type: "number" },
  { field: "Range_Km", headerName: "Range (km)", type: "number" },
  { field: "Efficiency_WhKm", headerName: "Efficiency (Wh/km)", type: "number" },
  { field: "FastCharge_KmH", headerName: "Fast Charge (km/h)", type: "number" },
  { field: "RapidCharge", headerName: "Rapid Charge", type: "string" },
  { field: "PowerTrain", headerName: "Power Train", type: "string" },
  { field: "PlugType", headerName: "Plug Type", type: "string" },
  { field: "BodyStyle", headerName: "Body Style", type: "string" },
  { field: "Segment", headerName: "Segment", type: "string" },
  { field: "Seats", headerName: "Seats", type: "number" },
  { field: "PriceEuro", headerName: "Price (Euro)", type: "number" },
  { field: "Date", headerName: "Date", type: "string" },
];

const criteriaOptions = {
  numeric: [
    "Equals",
    "Not Equals",
    "Greater Than",
    "Less Than",
    "Greater Than or Equal",
    "Less Than or Equal",
    "Is Empty",
  ],
  string: ["Contains", "Starts With", "Ends With", "Is Empty"],
};

const FilterBar = ({ onFilter }: FilterBarProps) => {
  const [filterColumn, setFilterColumn] = useState<string>("Brand");
  const [filterCriteria, setFilterCriteria] = useState<string>("Contains");
  const [filterValue, setFilterValue] = useState<string>("");

  const getCriteriaOptions = () => {
    return columnOptions.find((col) => col.field === filterColumn)?.type === "number"
      ? criteriaOptions.numeric.map((criteria) => (
          <MenuItem key={criteria} value={criteria}>
            {criteria}
          </MenuItem>
        ))
      : criteriaOptions.string.map((criteria) => (
          <MenuItem key={criteria} value={criteria}>
            {criteria}
          </MenuItem>
        ));
  };

  return (
    <Box display="flex" gap={2} mb={2}>
      <Select
        value={filterColumn}
        onChange={(e) => setFilterColumn(e.target.value)}
        sx={{ width: 150 }}
      >
        {columnOptions.map((col) => (
          <MenuItem key={col.field} value={col.field}>
            {col.headerName}
          </MenuItem>
        ))}
      </Select>

      <Select
        value={filterCriteria}
        onChange={(e) => setFilterCriteria(e.target.value)}
        sx={{ width: 150 }}
      >
        {getCriteriaOptions()}
      </Select>

      <TextField
        label="Filter Value"
        value={filterValue}
        type={
          columnOptions.find((col) => col.field === filterColumn)?.type === "number"
            ? "number"
            : "text"
        }
        onChange={(e) => setFilterValue(e.target.value)}
        sx={{ width: 300 }}
      />
      <Button
        variant="contained"
        onClick={() => onFilter(filterColumn, filterCriteria, filterValue)}
      >
        Filter
      </Button>
    </Box>
  );
};

export default FilterBar;
