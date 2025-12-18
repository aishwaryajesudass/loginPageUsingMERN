const User = require("../model/loginModel");
const bcrypt = require("bcryptjs");

const login = async (userData) => {
  const {  email, password } = userData;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
   
    email,
    password: hashedPassword,
  });

  return user;
};

module.exports = {
  login,
};
