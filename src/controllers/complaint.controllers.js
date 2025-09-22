const complaintModel = require('../models/create.complaint.model');
const storageService = require('../services/storage.services');
const { v4: uuid } = require('uuid');

// Create a new complaint

async function createComplaint(req, res) {
    try{
         // File upload (validation already passed)
        const fileUploadResult = await storageService.uploadImage(req.file.buffer, uuid());

         // Create food item (data is already validated)

        const Complaint = await complaintModel.create({
            file: fileUploadResult.url,
            description: req.body.description,
            location: req.body.location
        });

        res.status(201).json({
            success: true,
            message: 'Complent created successfully',
            complent: Complaint
            
        
        });

    }catch(error){
        res.status(500).json({
            success: false,
            message: 'failed to create complaint',
            error: error.message
        });
    }
}


async function getAllComplaints(req, res) {
    try{
        const complaints = await complaintModel.find();
        res.status(200).json({
            success: true,
            message: 'Complaints fetched successfully',
            complaints: complaints
        });
    }catch(error){
        res.status(500).json({
            success: false,
            message: 'failed to fetch complaints',
            error: error.message
        });
    }
}


async function deleteComplaint(req, res) {
    try{
        const complaintId = req.params.id;
        const deletedComplaint = await complaintModel.findByIdAndDelete(complaintId);
        if(!deletedComplaint){
            return res.status(404).json({
                success: false,
                message: 'complaint not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'complaint deleted successfully',
            complaint: deletedComplaint
        });
    }catch(error){
        res.status(500).json({
            success: false,
            message: 'failed to delete complent',
            error: error.message
        });
    }
}


module.exports = {
    createComplaint,
    getAllComplaints,
    deleteComplaint
};