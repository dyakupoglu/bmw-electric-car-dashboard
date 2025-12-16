import apiClient from "@/lib/api";
import { ElectricCar } from "@/types/electricCar";

export const fetchSearchedData = async (query: string): Promise<ElectricCar[]> => {
  try {
    const response = await apiClient.get<ElectricCar[]>(`/search`, {
      params: { q: query },
    });
    return response.data;
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch searched data: ${error.message}`);
    } else {
      throw new Error("An unknown error occurred");
    }
  }
};
