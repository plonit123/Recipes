const express = require('express');
const verifyJWT = require("../middleware/authMiddleware")

const router = express.Router();
const {addRecipe, getRecipe, deleteRecipe, updateRecipe, getAllRecipes} = require('../controllers/recipeController')

router.post('/addRecipe',addRecipe);
router.get('/getRecipe/:name',getRecipe);
router.get('/getAllRecipes',getAllRecipes);
router.delete('/deleteRecipe/:name',deleteRecipe);
router.put('/updateRecipe/:name',updateRecipe);

module.exports = router