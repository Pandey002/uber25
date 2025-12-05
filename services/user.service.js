const User = require('../models/user.model');

module.exports.createUser = async (data) => {
    const { fullname, email, password } = data;

    if (!fullname || !fullname.firstname || !email || !password) {
        throw new Error('All fields are required');
    }

    const user = await User.create({
        fullname: {
            firstname: fullname.firstname,
            lastname: fullname.lastname || ""
        },
        email,
        password
    });

    return user;
};
