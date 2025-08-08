import User from "../models/User.js";

export const userAuthorization = async (req, res, next) => {
  try {
    const { id } = req.authentication;
    const user = await User.findById(id);
    if (!user) {
      return res.status(403).json({ message: "You are not authorized to perform this action." });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
