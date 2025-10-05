import express from "express";
import {
  checkAuth,
  login,
  signup,
  uploadProfile,
} from "../controllers/userControllers.js";
import { protectRoute } from "../middleware/auth.js";
const userRouter = express.Router();

userRouter.post("/signup", signup);
userRouter.post("/login", login);
userRouter.put("/update-profile", protectRoute, uploadProfile);
userRouter.get("/check", protectRoute, checkAuth);

export default userRouter;
