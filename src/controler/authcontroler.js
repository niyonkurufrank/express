
import { StatusCodes } from "http-status-codes";
import User from "../models/user.js";
import hashPassword from "../../utils/passwordUtils.js";
import jwt from "jsonwebtoken"

class Controller {
    static signup = async (req, res) => {
        const { fullName, phone, email, password } = req.body;
        try {
            const encryptedPassword = await hashPassword(password);

            console.log("creating user");

            const user = await User.create({
                fullName,
                phone,
                email,
                password: encryptedPassword
            });
            if (!user) {
                return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                    success: false,
                    message: "Failed to create account"
                });
            } else {
                return res.status(StatusCodes.CREATED).json({
                    success: true,
                    message: "user created successfully",
                    user: {
                        id: user._id,
                        fullName: user.fullName,
                        phone: user.phone,
                        email: user.email
                    }
                });
            } 
            
        }catch (error) {
            console.log(`error is ${error}`);
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                success: error,
                message: "error is ${error}"
            });
        }

    };
    static getAllUsers = async (req, res) => {
        try {
            const users = await User.find().select("-password");

            return res.status(200).json({
                success: true,
                message: "Users retrieved successfully",
                data: users
            });
        } catch (error) {
            console.log(error);

            return res.status(500).json({
                success: false,
                message: "Failed to get users"
            });
        }
    };

    static getOneUser = async (req, res) => {
        try {
            const user = await User.findById(req.params.id)
                .select("-password");

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: "User found successfully",
                data: user
            });
        } catch (error) {
            console.log(error);

            return res.status(500).json({
                success: false,
                message: "Failed to get user"
            });
        }
    };

    static updateUser = async (req, res) => {
        try {
            const updateData = { ...req.body };

            delete updateData.password;

            const user = await User.findByIdAndUpdate(
                req.params.id,
                updateData,
                {
                    new: true,
                    runValidators: true
                }
            ).select("-password");

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: "User updated successfully",
                data: user
            });
        } catch (error) {
            console.log(error);

            return res.status(500).json({
                success: false,
                message: "Failed to update user"
            });
        }
    };

    static deleteUser = async (req, res) => {
        try {
            const user = await User.findByIdAndDelete(req.params.id);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: "User deleted successfully"
            });
        } catch (error) {
            console.log(error);

            return res.status(500).json({
                success: false,
                message: "Failed to delete user"
            });
        }
    };

    static login = async (req, res) => {
        const { email, password } = req.body;
        try {
            const user = await User.findOne({ email });
            if (!user) {
                return res.status(StatusCodes.NOT_FOUND).json({
                    success: false,
                    message: "Invalid email or password"
                });
            } else {
                const verifiedPassword = await comparePassword(req.body.password, user.password);
                if (!verifiedPassword) {
                    return res.status(StatusCodes.UNAUTHORIZED).json({
                        success: false,
                        message: "Invalid email or password"
                    });
                } else {
                    const userInfo = {
                        id: user._id,
                        role: user.role,
                    };

                    const token = jwt.sign(userInfo, process.env.SECRET_KEY, { expiresIn: "Id" });
                    return res.status(StatusCodes.OK).json({
                        success: true,
                        message: "Login successful",
                        token: token
                    });
                }
            }
        } catch (error) {
            console.log(`error is ${error}`);
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: "failed to login",
                error: error
            });
        }
    };
} 


export default Controller;