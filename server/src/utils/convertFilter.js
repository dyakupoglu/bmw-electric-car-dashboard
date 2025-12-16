export const convertFilter = (filter) => {
  const numericFields = [
    "AccelSec",
    "TopSpeed_KmH",
    "Range_Km",
    "Efficiency_WhKm",
    "FastCharge_KmH",
    "Seats",
    "PriceEuro",
  ];

  const convertedFilter = {};

  for (const key in filter) {
    if (filter.hasOwnProperty(key)) {
      let value = filter[key];

      if (numericFields.includes(key)) {
        // Convert value to a number
        const numValue = Number(value);
        if (!isNaN(numValue)) {
          convertedFilter[key] = numValue;
        } else {
          throw new Error(`Invalid value for numeric field ${key}: ${value}`);
        }
      } else {
        // Keep the value as is for non-numeric fields
        convertedFilter[key] = value;
      }
    }
  }

  return convertedFilter;
};