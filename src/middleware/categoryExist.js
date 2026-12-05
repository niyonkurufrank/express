import { StatusCodes } from "http-status-codes";
import Category from "../models/category.js";


async function categoryExist (req,res,next){

    try {
        const category = await Category.findOne({name:req.body.name})

        if(category){
            return res.status(StatusCodes.CONFLICT).json({
                success:false,
                message:"Category already exist"
            })
        }

        return next()
    } catch (error) {
          return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            message:` Error is : ${error}`
        })
    }

}

export default categoryExist