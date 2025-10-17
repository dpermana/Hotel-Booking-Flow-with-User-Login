const Room = require("../models/Room");

const getRooms = async (req, res) => {
    try {
        const rooms = await Room.find();
        res.json(rooms);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getRoom = async (req, res) => {
    const { id } = req.params;
    try {
        const room = await Room.findById(id);
        res.json(room);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getRooms, getRoom };
