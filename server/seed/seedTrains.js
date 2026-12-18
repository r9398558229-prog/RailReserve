
require("dotenv").config();

const connectDB = require("../config/db");
const mongoose = require("mongoose");
const Train = require("../models/Train");

const getJourneyDate = (daysFromToday) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  date.setHours(0, 0, 0, 0);
  return date;
};

const trains = [
  {
    trainNumber: "12711",
    trainName: "Pinakini Express",
    source: "Vijayawada",
    destination: "Chennai",
    departureTime: "06:10",
    arrivalTime: "14:10",
    availableSeats: 120,
    fare: 450,
    travelDate: getJourneyDate(2)
  },
  {
    trainNumber: "12839",
    trainName: "Chennai Superfast Express",
    source: "Vijayawada",
    destination: "Chennai",
    departureTime: "09:30",
    arrivalTime: "17:15",
    availableSeats: 85,
    fare: 550,
    travelDate: getJourneyDate(2)
  },
  {
    trainNumber: "16004",
    trainName: "Express Demonstration Train",
    source: "Vijayawada",
    destination: "Chennai",
    departureTime: "20:00",
    arrivalTime: "05:30",
    availableSeats: 60,
    fare: 650,
    travelDate: getJourneyDate(2)
  },
  {
    trainNumber: "12712",
    trainName: "Pinakini Express",
    source: "Vijayawada",
    destination: "Chennai",
    departureTime: "06:10",
    arrivalTime: "14:10",
    availableSeats: 100,
    fare: 450,
    travelDate: getJourneyDate(3)
  }
];

const seedTrains = async () => {
  try {
    await connectDB();

    for (const train of trains) {
      await Train.updateOne(
        {
          trainNumber: train.trainNumber,
          travelDate: train.travelDate
        },
        { $set: train },
        { upsert: true }
      );
    }

    console.log("Sample train records added successfully!");
  } catch (error) {
    console.error("Train seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedTrains();
