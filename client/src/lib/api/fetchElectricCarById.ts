import apiClient from "@/lib/api";
import { ElectricCar } from "@/types/electricCar";

export const fetchElectricCarById = async (id: string): Promise<ElectricCar> => {
  try {
    const response = await apiClient.get<ElectricCar>(`/${id}`);
    return response.data;
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch electric car by ID: ${error.message}`);
    } else {
      throw new Error("An unknown error occurred");
    }
  }
};
