const User = require("../models/model");

exports.getEmployees = async (req, res) => {

    try{
        const users = await User.find({ role: "employee" });

        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

// update employee status   

exports.updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const user = await User.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.json(user); // Send the updated user as a response
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// upadate employee role to admin
exports.updateEmployee = async (req, res) => {

    try{
        const user = await User.findByIdAndUpdate(req.params.id, { role: "admin" }, { new: true });

        res.json(user);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
}