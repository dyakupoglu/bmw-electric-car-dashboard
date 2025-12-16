import apiClient from "@/lib/api";
import { ElectricCar } from "@/types/electricCar";
import { Filter } from "@/types/filter";

export const fetchFilteredData = async (filter: Filter): Promise<ElectricCar[]> => {
  try {
    const response = await apiClient.post<ElectricCar[]>("/filter", filter);
    return response.data;
  } catch (error: unknown) {
    let errorMessage = "An unknown error occurred";

    if (error instanceof Error) {
      errorMessage = `Failed to fetch filtered data: ${error.message}`;
    }

    throw new Error(errorMessage);
  }
};
