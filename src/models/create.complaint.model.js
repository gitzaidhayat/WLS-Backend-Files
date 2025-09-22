const mongoose  = require('mongoose');

const complaintSchema = new mongoose.Schema({
    file: {
        type: String,
        required: true
    },
    description:{
        type: String,
        required: true
    },
    location:{
        type: String,
        required: true
    }
}, { timestamps: true });

const complaintModel = mongoose.model('Complaint', complaintSchema);

module.exports = complaintModel;