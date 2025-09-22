const authorityModel = require('../models/authority.model');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');



 async function authAuthorityMiddleware(req, res, next){

    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            massege : "Unauthorized Access"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const authority = await authorityModel.findById(decoded.id);

        req.authority = authority
        next()

    }catch(error){
        return res.status(403).json({ message: "Unauthorized Access" });

    }

 }






 module.exports ={authAuthorityMiddleware} 