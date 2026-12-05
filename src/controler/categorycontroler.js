import Category from "../models/category.js";
import { StatusCodes } from "http-status-codes";
import hashPassword from "../../utils/passwordUtils.js";

class CategoryController {
    static createCategory = async(req,res)=>{
        const { name,email,password,confirmPassword}= req.body

        if (password !== confirmPassword){
            return res.status(StatusCodes.BAD_REQUEST).json({
                success:false,
                message: 'Please password and confirm password should be match.'
            })
        }

      const encryptedPassword = await hashPassword(password)

      try {
        const category = await Category.create({ name,email,password:encryptedPassword})

        return res.status(StatusCodes.CREATED).json({
            success:true,
            message:"Category successfuly created",
            data:category
        })
      } catch (error) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            message:` Error is : ${error}`
        })
      }


    }

    static getAllCategories = async (req,res)=>{

        try {
            const categories = await Category.find()

            if(!categories){
                return res.status(StatusCodes.NOT_FOUND).json({
                    success:false,
                    message:"Category not found"
                })
            }else{
                return res.status(StatusCodes.OK).json({
                    success:true,
                    messge:"Categories successfuly retrived",
                    data:categories
                })
            }

        } catch (error) {
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            message:` Error is : ${error}`
        })
        }
    }


    static getOneCategory = async (req,res) =>{
        try {

            const category = await Category.findById(req.params.id)
             if(!category){
                return res.status(StatusCodes.NOT_FOUND).json({
                    success:false,
                    message:"Category not found"
                })
            }else{
                return res.status(StatusCodes.OK).json({
                    success:true,
                    messge:"Category successfuly retrived",
                    data:category
                })
            }
            
        } catch (error) {
             return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            message:` Error is : ${error}`
        })
        }
    }

    static updateCategory = async (req,res)=>{
        try {

            const category = await Category.findById(req.params.id)
             if(!category){
                return res.status(StatusCodes.NOT_FOUND).json({
                    success:false,
                    message:"Category not found"
                })
            }

            const newCategory = await Category.findByIdAndUpdate(req.params.id,req.body,{new:true})
            return res.status(StatusCodes.OK).json({
                success:true,
                message:"Category updated successfuly",
                data:newCategory
            })
            
        } catch (error) {
             return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            message:` Error is : ${error}`
        }) 
        }
    }

     static deleteOneCategory = async (req,res) =>{
        try {

            const category = await Category.findByIdAndDelete(req.params.id)
             if(!category){
                return res.status(StatusCodes.NOT_FOUND).json({
                    success:false,
                    message:"Category not found"
                })
            }else{
                return res.status(StatusCodes.OK).json({
                    success:true,
                    messge:"Category successfuly deleted",
                })
            }
            
        } catch (error) {
             return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            message:` Error is : ${error}`
        })
        }
    }
    static deletAllCategories = async (req,res)=>{

        try {
            const categories = await Category.find()

            if(!categories){
                return res.status(StatusCodes.NOT_FOUND).json({
                    success:false,
                    message:"Category not found"
                })
            }else{
                return res.status(StatusCodes.OK).json({
                    success:true,
                    messge:"Categories successfuly deleted",
                })
            }

        } catch (error) {
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            message:` Error is : ${error}`
        })
        }
    }
}

export default CategoryController