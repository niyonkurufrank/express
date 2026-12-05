import {body, validationResult} from 'express-validator'

export const userValidator = [
    body("fullName").notEmpty().withMessage("full name is required"),
    body("email").trim().isEmail().withMessage("please provide validemail"),
    body("password").notEmpty().isStrongPassword({
        minLength: 4,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
    }).withMessage("fullfill all requirements"),
    body("phone").notEmpty().isAlphanumeric
]

export const validateUser = (req,res,next)=>{
    try {
        const error = validationResult(req)
        if (!error.isEmpty()) {
            console.log(error.array().map(err=>err.msg), "errors to be displayed")
            return res.status(400).json({
                success:false,
                errors:errors.array().map(err=>error.msg)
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