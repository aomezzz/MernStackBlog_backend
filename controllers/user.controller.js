const bcrypt = require('bcrypt');
const UserModel = require('../models/User');
const SALT = bcrypt.genSaltSync(10);

exports.register = async (req, res) => {
    const {username, password} = req.body;
    if(!username || !password){
        return res.status(400).send({message: "Please provide username and password"});
    }
    const exittingUser = await UserModel.findOne({username});
    if(exittingUser){
        return res.status(400).send({message: "Username is already used"});
    }
    try {
        const hashedPassword = bcrypt.hashSync(password, SALT);
        const User = new UserModel(
            {username, 
            password: hashedPassword
        });
        res.send({message: "User registered successfully"
        });
    } catch (error) {
        res.status(500).send({message:error || "something occurred while registriction"});
    }
};