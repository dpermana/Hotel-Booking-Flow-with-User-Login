const express = require("express");
const router = express.Router();
const {
    createBooking,
    cancelBooking,
} = require("../controllers/bookingController");

router.post("/", createBooking);
router.delete("/:bookingId", cancelBooking);

module.exports = router;
