const express = require('express');
const mongoose = require("mongoose");
const cors = require("cors");
const User = require('./models/model'); // Import the User model

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/employeeDB")
    .then(() => {
        console.log("Connected to MongoDB");
        // Function to create a default admin user
        const createAdmin = async () => {
            try {
                const adminExists = await User.findOne({ role: 'admin' });
                if (!adminExists) {
                    const admin = new User({
                        name: 'Admin',
                        email: 'admin@gmail.com',
                        password: 'admin', // The pre-save hook will hash this
                        role: 'admin',
                        status: 'active'
                    });
                    await admin.save();
                    console.log('Default admin user created.');
                } else {
                    console.log('Admin user already exists.');
                }
            } catch (error) {
                console.error('Error creating default admin user:', error);
            }
        };
        // Call the function to ensure admin user exists
        createAdmin();
    }).catch((err) => {
        console.error("Error connecting to MongoDB", err);
    });

app.use("/api/auth", require("./routes/authRoutes"));
app.use('/api/admin', require("./routes/adminRoutes"));

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});