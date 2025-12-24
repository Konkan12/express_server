import express from "express";
import { userContoller } from "./user.controler";
import auth from "../../middleweare/auth";

const router = express.Router();

// router -> controller -> service

// create user
router.post("/", userContoller.creatUser);

// get all users
router.get("/", auth(), userContoller.getUser);

// get single user
router.get("/:id", userContoller.getSingelUser);

// update user
router.put("/:id", userContoller.userUpdate);

// delete user
router.delete("/:id", userContoller.userDelete);

export const userRouters = router;
