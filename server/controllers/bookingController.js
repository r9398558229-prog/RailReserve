const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Train = require("../models/Train");

// CREATE BOOKING
exports.createBooking = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const {
      trainId,
      passengerName,
      passengerAge,
      passengerGender,
      seatsBooked,
    } = req.body;

    const userId = req.user.id;
    const age = Number(passengerAge);
    const seats = Number(seatsBooked);

    // Validate required fields
    if (
      !trainId ||
      !passengerName?.trim() ||
      passengerAge === undefined ||
      !passengerGender ||
      seatsBooked === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all booking details",
      });
    }

    if (!mongoose.isValidObjectId(trainId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid train ID",
      });
    }

    if (!Number.isInteger(age) || age < 1 || age > 120) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid passenger age",
      });
    }

    if (!Number.isInteger(seats) || seats < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid seat quantity",
      });
    }

    if (!["Male", "Female", "Other"].includes(passengerGender)) {
      return res.status(400).json({
        success: false,
        message: "Invalid passenger gender",
      });
    }

    let booking;

    await session.withTransaction(async () => {
      // Atomically reserve seats only if enough are available
      const train = await Train.findOneAndUpdate(
        {
          _id: trainId,
          availableSeats: { $gte: seats },
        },
        {
          $inc: { availableSeats: -seats },
        },
        {
          new: true,
          session,
        }
      );

      if (!train) {
        const exists = await Train.exists({ _id: trainId }).session(session);

        throw new Error(
          exists ? "Not enough seats available" : "Train not found"
        );
      }

      const totalFare = train.fare * seats;

      const createdBookings = await Booking.create(
        [
          {
            user: userId,
            train: trainId,
            passengerName: passengerName.trim(),
            passengerAge: age,
            passengerGender,
            seatsBooked: seats,
            totalFare,
          },
        ],
        { session }
      );

      booking = createdBookings[0];
    });

    return res.status(201).json({
      success: true,
      message: "Ticket booked successfully",
      booking,
    });
  } catch (error) {
    const status =
      error.message === "Train not found" ? 404 :
      error.message === "Not enough seats available" ? 400 : 500;

    return res.status(status).json({
      success: false,
      message: status === 500
        ? "Unable to create booking"
        : error.message,
    });
  } finally {
    await session.endSession();
  }
};

// GET MY BOOKINGS
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user.id,
    })
      .populate("train")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve bookings",
    });
  }
};

// CANCEL BOOKING
exports.cancelBooking = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { bookingId } = req.params;

    if (!mongoose.isValidObjectId(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    let cancelledBooking;

    await session.withTransaction(async () => {
      // Only the owner can cancel their confirmed booking
      cancelledBooking = await Booking.findOneAndUpdate(
        {
          _id: bookingId,
          user: req.user.id,
          bookingStatus: "Confirmed",
        },
        {
          $set: { bookingStatus: "Cancelled" },
        },
        {
          new: true,
          session,
        }
      );

      if (!cancelledBooking) {
        throw new Error("BOOKING_NOT_CANCELLABLE");
      }

      // Return cancelled seats to train availability
      const train = await Train.updateOne(
        { _id: cancelledBooking.train },
        {
          $inc: { availableSeats: cancelledBooking.seatsBooked },
        },
        { session }
      );

      if (train.matchedCount !== 1) {
        throw new Error("TRAIN_NOT_FOUND");
      }
    });

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      booking: cancelledBooking,
    });
  } catch (error) {
    if (error.message === "BOOKING_NOT_CANCELLABLE") {
      return res.status(404).json({
        success: false,
        message: "Booking not found or already cancelled",
      });
    }

    if (error.message === "TRAIN_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        message: "Associated train not found",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to cancel booking",
    });
  } finally {
    await session.endSession();
  }
};