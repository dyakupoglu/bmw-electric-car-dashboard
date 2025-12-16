const mongoose = require("mongoose");

const electricCarSchema = new mongoose.Schema({
  Brand: { type: String, required: true },
  Model: { type: String, required: true },
  AccelSec: { type: Number },
  TopSpeed_KmH: { type: Number },
  Range_Km: { type: Number },
  Efficiency_WhKm: { type: Number },
  FastCharge_KmH: { type: Number },
  RapidCharge: { type: String },
  PowerTrain: { type: String },
  PlugType: { type: String },
  BodyStyle: { type: String },
  Segment: { type: String },
  Seats: { type: Number },
  PriceEuro: { type: Number },
  Date: { type: Date },
});

module.exports = mongoose.model("electric_cars", electricCarSchema);