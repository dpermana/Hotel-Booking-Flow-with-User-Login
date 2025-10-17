const Booking = require("../models/Booking");
const Room = require("../models/Room");
const User = require("../models/User");

const createBooking = async (req, res) => {
    const { userId, roomId, date } = req.body;
    try {
        const booking = await Booking.create({ userId, roomId, date });
        res.json({ success: true, booking });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

const cancelBooking = async (req, res) => {
    const { bookingId } = req.params;
    try {
        const booking = await Booking.findByIdAndDelete(bookingId);
        if (!booking)
            return res
                .status(404)
                .json({ success: false, message: "Booking not found" });
        res.json({ success: true, message: "Booking canceled" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = { createBooking, cancelBooking };
