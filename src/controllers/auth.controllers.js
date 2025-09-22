const userModel = require('../models/user.model');
const authorityModel = require('../models/authority.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');





async function registerUser(req, res) {

    const { fullName, email, password } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        email
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: user._id,
    },process.env.JWT_SECRET )

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })

}

async function loginUser(req, res) {
    const { email, password } = req.body;
    const user = await userModel.findOne({
        email
    })

    if (!user) {
        return res.status(400).json({
            message: "User does not exist"
        })
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
        return res.status(400).json({
            message: "Invalid credentials"
        })
    }   
    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET)
    res.cookie("token", token)

    res.status(200).json({
        message: "User logged in successfully",
        user: {
            _id: user._id,
            email: user.email,  
            fullName: user.fullName,
            authorityType: user.authorityType 
        }
    })

}

function logoutUser(req, res) {
    res.clearCookie("token")
    res.status(200).json({
        message: "User logged out successfully"
    })
}

async function registerAuthority(req, res) {
    try {
        const { fullName, authorityType, email, password } = req.body;

        // Check if authority already exists
        const isAuthorityAlreadyExists = await authorityModel.findOne({ email });
        
        if (isAuthorityAlreadyExists) {
            return res.status(400).json({
                message: "Authority already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create authority - enum validation happens automatically
        const authority = await authorityModel.create({
            fullName,
            authorityType,  // Will be validated against enum values
            email,
            password: hashedPassword
        });

        // Generate JWT token
        const token = jwt.sign(
            { id: authority._id },
            process.env.JWT_SECRET
        );

        res.cookie("token", token);

        res.status(201).json({
            message: "Authority registered successfully",
            authority: {
                _id: authority._id,
                email: authority.email,
                fullName: authority.fullName,
                authorityType: authority.authorityType
            }
        });

    } catch (error) {
        // Handle validation errors
        if (error.name === 'ValidationError') {
            const validationErrors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                message: "Validation failed",
                errors: validationErrors
            });
        }

        console.error('Register authority error:', error);
        res.status(500).json({
            message: "Registration failed"
        });
    }
}


async function loginAuthority(req, res) {
    const { email, password } = req.body;
    const authority = await authorityModel.findOne({
        email, authorityType: { $in: ['Worker', 'Verification', 'Admin'] }
    })

    if (!authority) {
        return res.status(400).json({
            message: "Authority does not exist"
        })
    }

    const isPasswordCorrect = await bcrypt.compare(password, authority.password);

    if (!isPasswordCorrect) {
        return res.status(400).json({
            message: "Invalid credentials"
        })
    }

    const token = jwt.sign({
        id: authority._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message: "Authority logged in successfully",
        authority: {
            _id: authority._id,
            email: authority.email,
            fullName: authority.fullName,
            authorityType: authority.authorityType
        }
    })

}

async function logoutAuthority(req, res) {
    res.clearCookie("token")
    res.status(200).json({
        message: "Authority logged out successfully"
    })
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerAuthority,
    loginAuthority,
    logoutAuthority
}