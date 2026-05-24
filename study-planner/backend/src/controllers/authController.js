const User = require("../models/User");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");


// 🔥 REGISTER
const register = async (req, res) => {

  try {

    const { email, password } = req.body;

    console.log(email, password);

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({
        message: "User already exists",
      });

    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    console.log("HASH:", hashedPassword);

    const user = await User.create({
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User created",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }

};


// 🔥 LOGIN
const login = async (req, res) => {

  try {

    const { email, password } = req.body;

    console.log("LOGIN DATA:");
    console.log(email);
    console.log(password);

    const user =
      await User.findOne({ email });

    console.log("FOUND USER:");
    console.log(user);

    if (!user) {

      return res.status(400).json({
        message: "Invalid email",
      });

    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    console.log("PASSWORD MATCH:");
    console.log(isMatch);

    if (!isMatch) {

      return res.status(400).json({
        message: "Invalid password",
      });

    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      "SECRETKEY"
    );

    res.json({
      token,
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }

};


module.exports = {
  register,
  login,
};