export interface ElectricCar {
  _id: string;
  Brand: string;
  Model: string;
  AccelSec: number | null;
  TopSpeed_KmH: number | null;
  Range_Km: number | null;
  Efficiency_WhKm: number | null;
  FastCharge_KmH: number | null;
  RapidCharge: string;
  PowerTrain: string;
  PlugType: string;
  BodyStyle: string;
  Segment: string;
  Seats: number | null;
  PriceEuro: number | null;
  Date: string;
}
