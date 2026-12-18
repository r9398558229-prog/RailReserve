const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    train: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Train",
      required: true
    },

    passengerName: {
      type: String,
      required: true,
      trim: true
    },

    passengerAge: {
      type: Number,
      required: true,
      min: 1
    },

    passengerGender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true
    },

    seatsBooked: {
      type: Number,
      required: true,
      min: 1
    },

    totalFare: {
      type: Number,
      required: true
    },

    bookingStatus: {
      type: String,
      enum: ["Confirmed", "Cancelled"],
      default: "Confirmed"
    },

    bookingDate: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Booking", bookingSchema);