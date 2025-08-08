import e from "express";
import User from "../models/User.js";
import { verifyPassword, hashPassword } from "../utils/hashPassword.js";
import { uploadSingleImage, deleteSingleImage } from "../utils/imageUpload.js";
import { generateAuthToken } from "../utils/jwt.js";

export const signup = async (email, password, firstName, lastName) => {
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            throw new Error("User already exists");
        }
        const hash = await hashPassword(password);
        await User.create({ email, password: hash, firstName, lastName });
        const user = await User.findOne({ email });
        const token = generateAuthToken(user._id, user.email, false);
        return token;
    } catch (err) {
        throw err;
    }
};
export const login = async (email, password) => {
    try {
        const user = await User.findOne({ email });
        if (!user) {
            // Invalid user email or password
            throw new Error("Invalid user email or password");
        }
        const isPasswordValid = await verifyPassword(password, user.password);
        if (!isPasswordValid) {
            // Invalid user email or password
            throw new Error("Invalid user email or password");
        }

        const token = generateAuthToken(user._id, user.email, false);
        return token;

    } catch (err) {
        throw err;
    }
};

export const updateUserProfile = async (user, firstName, lastName) => {
    try {
        await User.findByIdAndUpdate(user._id, { firstName, lastName });
    } catch (err) {
        throw err;
    }
};
export const updateProfilePicture = async (user, filePath) => {
    try {
        if (user.profilePicture && user.profilePicture.publicId && user.profilePicture.publicId !== "") {
            await deleteSingleImage(user.profilePicture.publicId);
        }

        const result = await uploadSingleImage(filePath);

        await User.findByIdAndUpdate(user._id, { profilePicture: { url: result.url, publicId: result.publicId } });

    }
    catch (err) {
        throw err;
    }
};

export const getProfileData = async (userId) => {
    try {
        const user = await User.findById(userId);
        return user;
    } catch (err) {
        throw err;
    }
};
