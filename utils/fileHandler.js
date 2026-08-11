const fs = require("fs").promises;
const path = require("path");

const usersFile = path.join(
    __dirname,
    "../data/user.json"
);


const readUsers = async () => {

    const data = await fs.readFile(
        usersFile,
        "utf-8"
    );

    return JSON.parse(data);
};


const writeUsers = async (users) => {

    await fs.writeFile(
        usersFile,
        JSON.stringify(users, null, 2)
    );
};


module.exports = {
    readUsers,
    writeUsers
};