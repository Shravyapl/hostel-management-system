const express = require('express');
const router = express.Router();
const room = require('../models/room'); 

// 1. Route to Get all Rooms (for the table)
router.get('/rooms', async (req, res) => {
    try {
        const allRooms = await room.find(); 
        res.json(allRooms);
    } catch (err) {
        res.status(500).json({ message: "Error fetching rooms" });
    }
});

// 2. Route to Allocate a Room
router.post('/allocate', async (req, res) => {
    try {
        // Find the first available room
        const availableRoom = await room.findOne({ status: "Available" });
        
        if (!availableRoom) {
            return res.status(400).json({ message: "No rooms available!" });
        }

        // Add a student
        availableRoom.occupied += 1;
        
        // If it's at max capacity, mark it as Full
        if (availableRoom.occupied >= availableRoom.capacity) {
            availableRoom.status = "Full";
        }

        await availableRoom.save();
        res.json({ message: "Success!", roomNumber: availableRoom.roomNumber });
        
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});
// Route to reset all rooms for a fresh demo
router.put('/reset', async (req, res) => {
    try {
        await room.updateMany({}, { occupied: 0, status: "Available" });
        res.json({ message: "Hostel has been emptied!" });
    } catch (err) {
        res.status(500).json({ message: "Reset failed" });
    }
});
// THIS MUST ONLY APPEAR ONCE AT THE VERY BOTTOM
module.exports = router;