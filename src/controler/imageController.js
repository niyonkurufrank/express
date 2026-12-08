import image from "../models/imageModel.js";
import { StatusCodes } from "http-status-codes";
import cloudinary from "../../utils/cloudinary.js";

export const uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(StatusCodes.BAD_REQUEST).json({
                success: false,
                message: "Please provide an image"
            });
        }

        const result = await cloudinary.uploader.upload(req.file.path, {
            folder: "upload-image"
        });

        const image = new image({
            image: {
                public_id: result.public_id,
                url: result.secure_url
            }
        });

        await image.save();

        return res.status(StatusCodes.CREATED).json({
            success: true,
            message: "Image uploaded successfully",
            data: image
        });
    }catch (error) {
        console.log("Cloudinary upload error:", error);
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Error uploading image",
            error: error.message
        });
    }
};

const getAllImages = async (req, res) => {
    try {
        const images = await image.find()
        if (!image) {
            return res.status(StatusCodes.NOT_FOUND).json({
                success: false,
                message: "No images found"
            });
        }
        return res.status(StatusCodes.OK).json({
            success: true,
            message: "Images retrieved successfully",
            data: images
        });
    } catch (error) {
        console.log("Error is:", error);
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Error retrieving images",
            error: error.message
        });
    }
};

export default getAllImages;