import express from "express"
import CategoryController from "../controler/categorycontroler.js"
import categoryExist from "../middleware/categoryExist.js"


const router = express.Router()

router.post("/create",categoryExist,CategoryController.createCategory)
router.get("/",CategoryController.getAllCategories)
router.get("/:id",CategoryController.getOneCategory)
router.patch("/:id",CategoryController.updateCategory)
router.delete("/:id",CategoryController.deleteOneCategory)
router.delete("/",CategoryController.deletAllCategories)
export default router