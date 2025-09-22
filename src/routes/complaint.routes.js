const express = require('express');
const router = express.Router();
const multer = require('multer');
const complaintController = require('../controllers/complaint.controllers')
const validator = require('../middlewares/complaintCreate.validator.middelware')
const authMiddleware = require('../middlewares/auth.middelware');



const upload = multer({
    storage: multer.memoryStorage()
});

/* POST '/api/complaints'   [protected] */ 

router.post('/', 
    authMiddleware.authAuthorityMiddleware,
    upload.single('file'),
    validator.validateComplaintRule,
    validator.validateRequest,
    complaintController.createComplaint
)


/* GET '/api/complaints'   [protected] */ 

router.get('/', authMiddleware.authAuthorityMiddleware,
    complaintController.getAllComplaints
)


/* DELETE '/api/complaints/:id'   [protected] */ 

router.delete('/id', 
    authMiddleware.authAuthorityMiddleware,
    complaintController.deleteComplaint
)



module.exports = router