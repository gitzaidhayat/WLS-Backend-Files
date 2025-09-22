const mongoose = require('mongoose');

const authoritySchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    authorityType: {
        type: String,
        required: true,
        enum: ['Worker', 'Verification', 'Admin'],  
        message: 'Authority type must be either Worker or Verification or Admin'
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});




const authorityModel = mongoose.model('Authority', authoritySchema);

module.exports = authorityModel;
