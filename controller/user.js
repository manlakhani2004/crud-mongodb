const User = require('../models/User');

exports.createUser = async (req, res) => {
    try {
        const { name, email, mobileno, password } = req.body;
        const response = await User.create({ name, email, mobileno, password });

        return res.status(200).json({
            message: "User created Succesfully",
            response: response
        })

    } catch (error) {
        return res.status(500).json({
            message: "something went wrong",
            error: error.message
        })
    }

}


exports.getAllUsers = async (req, res) => {
    try {

        const response = await User.find();

        return res.status(200).json({
            message: "Fetch User Succesfully",
            response: response
        })

    } catch (error) {
        return res.status(500).json({
            message: "something went wrong",
            error: error.message
        })
    }

}

exports.deleteUser = async (req, res) => {
    try {
        const userId = req.params['id'];
        const response = await User.findByIdAndDelete({ _id: userId });

        return res.status(200).json({
            message: "user deleted successfully",
            response: response
        })
    } catch (error) {
        return res.status(500).json({
            message: "something went wrong",
            error: error.message
        })
    }
}

exports.updateUser = async (req, res) => {
    try {
        const userId = req.params['id'];
        const { name, email, mobileno, password } = req.body;
        const response = await User.findByIdAndUpdate({ _id: userId }, { name, email, mobileno, password });

        return res.status(200).json({
            message: "user updated successfully",
            response: response
        })
    } catch (error) {
        return res.status(500).json({
            message: "something went wrong",
            error: error.message
        })
    }
}