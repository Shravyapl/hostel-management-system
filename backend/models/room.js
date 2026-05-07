const mongoose = require('mongoose');

const RoomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  capacity: { type: Number, default: 4 },
  occupied: { type: Number, default: 0 },
  status: { type: String, default: "Available" } // Available or Full
});

module.exports = mongoose.model('Room', RoomSchema);