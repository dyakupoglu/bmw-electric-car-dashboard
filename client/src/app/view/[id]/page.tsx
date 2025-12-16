"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  Box,
  Button,
  Typography,
  CircularProgress,
  Divider,
} from "@mui/material";
import { fetchElectricCarById } from "@/lib/api/fetchElectricCarById";
import { ElectricCar } from "@/types/electricCar";

const ViewPage: React.FC = () => {
  const router = useRouter();
  const { id } = useParams();

  const [carDetails, setCarDetails] = useState<ElectricCar | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchElectricCarById(Array.isArray(id) ? id[0] : id);
        setCarDetails(data);
      } catch (err: unknown) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch car details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading)
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <Typography color="error" variant="h6">
          {error}
        </Typography>
      </Box>
    );

  return (
    <Box px={4} py={2}>
      {carDetails && (
        <Box display={"flex"} flexDirection={"column"}>
          <Typography variant="h4">Car Details</Typography>
          <Divider sx={{ my: 1 }} />
          {Object.entries(carDetails)
            .filter(([key]) => key !== "_id")
            .map(([key, value]) => (
              <Typography key={key} variant="body1" sx={{ mb: 1 }}>
                <strong>{key.replace(/_/g, " ")}:</strong>{" "}
                {value !== null && value !== undefined
                  ? typeof value === "number"
                    ? value.toLocaleString()
                    : value.toString()
                  : "N/A"}
              </Typography>
            ))}
        </Box>
      )}
      <Divider sx={{ my: 1 }} />
      <Button
        variant="contained"
        color="primary"
        onClick={() => router.push("/")}
        sx={{ my: 1 }}
      >
        Back to Data Grid
      </Button>
    </Box>
  );
};

export default ViewPage;
