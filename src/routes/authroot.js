
import express from "express";
import Controller from "../controler/authcontroler.js";
import userExist from "../middleware/existinguser.js";
import { userValidator , validateUser} from "../middleware/userValidation.js";

const router = express.Router();

router.post("/signup", userExist, userValidator,validateUser, Controller.signup);
router.get("/users", Controller.getAllUsers);
router.get("/users/:id", Controller.getOneUser);
router.patch("/users/:id", Controller.updateUser);
router.delete("/users/:id", Controller.deleteUser);

export default router;