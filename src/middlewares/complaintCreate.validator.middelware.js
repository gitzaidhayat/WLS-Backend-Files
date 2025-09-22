const { body, validationResult } = require("express-validator");
const multer = require('multer');



const upload = multer({
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
    fileFilter: (req, file, cb) => {
        const allowedMimes = [
            'image/jpeg', 'image/png', 'image/gif', 'image/webp',
            'video/mp4', 'video/mpeg', 'video/quicktime', 'video/x-msvideo'
        ];
        
        if (allowedMimes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Only image and video files are allowed'), false);
        }
    }
});

// Middleware to validate complaint creation request
const validateComplaintRule = [
  body("description")
    .notEmpty().withMessage("Complaint description is required")
    .isString().withMessage("Complaint description must be a string")
    .isLength({ min: 10, max: 500 }).withMessage("Complaint description must be between 10 and 500 characters")
    .trim(),

  body("location").notEmpty().withMessage("Location is required"),

 body('file').custom((value, { req }) => {
        if (!req.file) {
            throw new Error('Water leakage image/video is required');
        }
        return true;
    })
];

// Error handler middleware
function validateRequest(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array(),
    });
  }
  next();
}

module.exports = {
  validateComplaintRule,
  validateRequest,
};
