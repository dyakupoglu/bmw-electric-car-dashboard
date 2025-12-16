import React from "react";
import { Button, Box } from "@mui/material";
import { useRouter } from "next/navigation";
import { ICellRendererParams } from "@ag-grid-community/core";
import { ElectricCar } from "@/types/electricCar";

interface CustomButtonProps extends ICellRendererParams {
  data: ElectricCar;
}

const CustomButtons: React.FC<CustomButtonProps> = ({ data }) => {
  const router = useRouter();

  const handleView = () => {
    router.push(`/view/${data._id}`);
  };

  const handleDelete = () => {
    alert(`Deleting ${data.Brand} ${data.Model}`);
  };

  return (
    <Box display="flex" alignItems="center" gap={1} height="100%">
      <Button variant="contained" size="small" onClick={handleView}>
        View
      </Button>
      <Button variant="contained" size="small" color="error" onClick={handleDelete}>
        Delete
      </Button>
    </Box>
  );
};

export default CustomButtons;
