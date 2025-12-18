const authService = require("../service/loginService");

const login = async (req, res) => {
  try {
    const user = await authService.login(req.body);
    res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

module.exports = {
  login,
};
