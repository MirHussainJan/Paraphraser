import { Router } from "express";
import { userSignup, userLogin, userProfile, userLogout, userCheckAuthStatus, getUserProfileData, updateUserProfilePicture } from "../controllers/user.controller.js";
import { userLoginSchema, userSignupSchema, userUpdateProfileSchema } from "../validators/user.validator.js";
import { validate } from "../middlewares/validate.js";

import { authenticateUserToken } from "../middlewares/auth.js";
import { userAuthorization } from "../middlewares/authorization.js";
import { upload } from "../middlewares/multer.js";

export const userRoutes = Router();

userRoutes.post("/login", validate(userLoginSchema, 'body'), userLogin);
userRoutes.post("/signup", validate(userSignupSchema, 'body'), userSignup);
userRoutes.patch("/updateProfile", authenticateUserToken, userAuthorization, validate(userUpdateProfileSchema, 'body'), userProfile);
userRoutes.post("/logout", authenticateUserToken, userLogout);
userRoutes.get("/checkAuthStatus", authenticateUserToken, userCheckAuthStatus);

userRoutes.get("/getProfile", authenticateUserToken, userAuthorization, getUserProfileData);
userRoutes.patch("/updateProfilePicture", authenticateUserToken, userAuthorization, upload, updateUserProfilePicture);
