// Create Server
const express = require("express");
const cookieParser = require("cookie-parser");
const complaintRoutes = require('./routes/complaint.routes')
const authRoutes = require('./routes/auth.routes');



// Middleware
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



// Routes  
app.get('/', (req, res) => {
  res.send('welcome to wls system')
});

app.use('/api/complaints', complaintRoutes);
app.use('/api', authRoutes);

module.exports = app;