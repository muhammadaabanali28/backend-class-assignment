const bcrypt = require("bcrypt");

const {
    readUsers,
    writeUsers
} = require("../utils/fileHandler");


const registerUser = async (email, password) => {

    const users = await readUsers();

    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {
        return {
            statusCode: 409,
            message: "Email already exists"
        };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
        id: Date.now(),
        email: email,
        password: hashedPassword
    };

    users.push(newUser);

    await writeUsers(users);

    return {
        statusCode: 201,
        message: "User registered successfully"
    };
};


const loginUser = async (email, password) => {

    const users = await readUsers();

    const user = users.find(
        user => user.email === email
    );

    if (!user) {
        return {
            statusCode: 401,
            message: "Invalid email or password"
        };
    }

    const passwordMatch = await bcrypt.compare(
        password,
        user.password
    );

    if (!passwordMatch) {
        return {
            statusCode: 401,
            message: "Invalid email or password"
        };
    }

    return {
        statusCode: 200,
        message: "Login successful"
    };
};


module.exports = {
    registerUser,
    loginUser
};