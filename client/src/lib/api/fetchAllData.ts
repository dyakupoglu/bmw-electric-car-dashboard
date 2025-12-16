import apiClient from "@/lib/api";
import { ElectricCar } from "@/types/electricCar";

export const fetchAllData = async (): Promise<ElectricCar[]> => {
  try {
    const response = await apiClient.get<ElectricCar[]>("/");
    return response.data;
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch all data: ${error.message}`);
    } else {
      throw new Error("An unknown error occurred");
    }
  }
};
