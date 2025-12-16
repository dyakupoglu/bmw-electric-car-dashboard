import { ColDef } from "@ag-grid-community/core";
import { ElectricCar } from "@/types/electricCar";
import CustomButtons from "@/components/grid/CustomButtons";

const DEFAULT_COLUMN_WIDTH = 200;

export const generateColumnDefs = (): ColDef<ElectricCar>[] => {
  const columnMappings: Partial<Record<keyof ElectricCar | "Actions", ColDef<ElectricCar>>> = {
    Brand: { headerName: "Brand" },
    Model: { headerName: "Model" },
    AccelSec: {
      headerName: "0-100 Acceleration (s)",
      valueFormatter: (p) => (p.value !== null ? `${p.value} s` : "N/A"),
    },
    TopSpeed_KmH: {
      headerName: "Top Speed (Km/h)",
      valueFormatter: (p) => (p.value !== null ? `${p.value} Km/h` : "N/A"),
    },
    Range_Km: {
      headerName: "Range (Km)",
      valueFormatter: (p) => (p.value !== null ? `${p.value} Km` : "N/A"),
    },
    Efficiency_WhKm: {
      headerName: "Efficiency (Wh/Km)",
      valueFormatter: (p) => (p.value !== null ? `${p.value} Wh/Km` : "N/A"),
    },
    FastCharge_KmH: {
      headerName: "Fast Charge Speed (Km/h)",
      valueFormatter: (p) => (p.value !== null ? `${p.value} Km/h` : "N/A"),
    },
    RapidCharge: { headerName: "Rapid Charge" },
    PowerTrain: { headerName: "Power Train" },
    PlugType: { headerName: "Plug Type" },
    BodyStyle: { headerName: "Body Style" },
    Segment: { headerName: "Segment" },
    Seats: {
      headerName: "Seats",
      valueFormatter: (p) => (p.value !== null ? `${p.value}` : "N/A"),
    },
    PriceEuro: {
      headerName: "Price (€)",
      valueFormatter: (p) =>
        p.value !== null ? `€${Math.floor(p.value).toLocaleString()}` : "N/A",
    },
    Date: {
      headerName: "Manufacturing Date",
      valueFormatter: (p) => new Date(p.value as string).toLocaleDateString(),
    },
    Actions: {
      headerName: "Actions",
      cellRenderer: CustomButtons,
      width: 250,
    },
  };

  return Object.keys(columnMappings).map((key) => ({
    field: key as keyof ElectricCar,
    ...columnMappings[key as keyof ElectricCar],
    width: columnMappings[key as keyof ElectricCar]?.width || DEFAULT_COLUMN_WIDTH,
    // sortable: true,
    filter: true,
  }));
};
