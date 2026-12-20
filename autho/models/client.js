const mongoose = require('mongoose');

require("../db"); // Import the connection file

const clientSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true // Ensures each client is associated with a user
  },
  // Real link back to the case this client belongs to. Filled in by
  // /createcase when it auto-creates the client, or by /createclient
  // when it finds a matching existing case by case_ref_no.
  case: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "cases"
  },
  client_name: {
    type: String,
    required: true, // Ensures the client name is mandatory
    trim: true,     // Removes extra spaces
  },
  phone: {
    type: String,
    required: true,
    validate: {
      validator: (value) => /^\d{10}$/.test(value),
      message: "Phone number must be 10 digits",
    },
  },
  case_ref_no: {
    type: Number,
    required: true,
  },
});
clientSchema.index({ user: 1, case_ref_no: 1 }, { unique: true });
module.exports = mongoose.model('client', clientSchema);