// _id: 5a68fdc3615eda645bc6bdec

// 12 bytes
// 4 bytes - timestamp
// 3 bytes - machine identifier
// 2 bytes - process identifier
// 3 bytes - counter

// 1 byte = 8 bits

const mongoose = require("mongoose");

const id = new mongoose.Types.ObjectId();
console.log(id);
console.log("Timestamp: ", id.getTimestamp());

const isValid = mongoose.Types.ObjectId.isValid("1234");
console.log(isValid);
