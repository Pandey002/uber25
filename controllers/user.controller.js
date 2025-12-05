const userModel = require('../models/user.model');
const userService = require('../services/user.service');
const { validationResult } = require('express-validator');

module.exports.registerUser = async (req, res) => {
    try {
        const err = validationResult(req);

        if (!err.isEmpty()) {
            return res.status(400).json({ errors: err.array() });
        }

        const { fullname, email, password } = req.body;

        const isUserExist = await userModel.findOne({ email });
        if (isUserExist) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = await userService.createUser({
            fullname: {
                firstname: fullname.firstname,
                lastname: fullname.lastname
            },
            email,
            password
        });

        const token = user.generateAuthToken();

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
