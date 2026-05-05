const express = require('express')
const recipeRouter = require('./routes/recipes.routes');
const ingredientRouter = require('./routes/ingredients.routes');
const app = express();

app.use('/recipes', recipeRouter);
app.use('/ingredients', ingredientRouter);

app.listen(3001, () => {
    console.log('Server is running on Port 3001. ');
});