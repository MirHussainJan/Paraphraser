import fs from "fs";
import { signup, login, updateUserProfile, updateProfilePicture, getProfileData } from "../services/user.service.js";

export const userSignup = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    const token = await signup(email, password, firstName, lastName);
    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });
    // Signup successful
    return res.status(201).json({ message: "Registration successful" });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const token = await login(email, password);
    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });
    // Login successful
    return res.status(200).json({ message: "Login successful" });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};
export const userProfile = async (req, res) => {
  try {
    const { firstName, lastName } = req.body;
    await updateUserProfile(req.user, firstName, lastName);
    return res.status(200).json({ message: "Profile successfully updated" });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ message: err.message });
  }
};
export const userLogout = async (req, res) => {
  try {
    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: true,
      sameSite: "None",
      maxAge: 3 * 24 * 60 * 60 * 1000,
    });

    // Logout successful
    return res.status(200).json({ message: "Logout successful" });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ message: err.message });
  }
}

export const updateUserProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      // No Picture uploaded
      return res.status(400).json({ message: "No image uploaded" });
    }
    await updateProfilePicture(req.user, req.file.path);

    // Profile picture updated successfully
    return res.status(200).json({ message: "Profile picture successfully updated" });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ message: err.message });
  }
  finally {
    if (req.file && req.file.path && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
  }
}

export const getUserProfileData = async (req, res) => {
  try {
    const user = await getProfileData(req.user._id);

    // Profile data fetched successfully
    return res.status(200).json({ message: "Profile data successfully retrieved", user: user });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ message: err.message });
  }
}

export const userCheckAuthStatus = async (req, res) => {
  try {

    // Authenticated
    return res.status(200).json({ message: "Authenticated" });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ message: err.message });
  }
}
