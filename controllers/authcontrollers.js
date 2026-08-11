const {
    registerUser,
    loginUser
} = require("../services/authService");

const signup = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const result = await registerUser(email, password);

        return res.status(result.statusCode).json({
            message: result.message
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error"
        });
    }
};


const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const result = await loginUser(email, password);

        return res.status(result.statusCode).json({
            message: result.message
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error"
        });
    }
};


module.exports = {
    signup,
    login
};