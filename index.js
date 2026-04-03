const express = require("express")
const app = express()

const {initializeDatabase} = require("./db/db.connect")
const Recipe = require("./models/recipe.module")

app.use(express.json())
initializeDatabase()


async function createRecipeData(newRecipe){
    try{
        const recipe = new Recipe(newRecipe)
        const saveRecipes = await recipe.save()
        return saveRecipes
    }catch(error){
        console.log(error)
    }
}


app.post("/recipe", async (req, res)=>{
    try{
        const saveRecipe = await createRecipeData(req.body)
        res.status(200).json({message: "Recipe Data save Successfully.", recipe : saveRecipe})
    }catch(error){
        res.status(500).json({error: "Error not Found."})
    }
})

async function allrecipes(){
    try{
        const recipeall = await Recipe.find()
        return recipeall
    }catch(error){
        console.log(error)
    }
}

app.get("/recipe", async (req, res)=>{
    try{
        const allData = await allrecipes()
        if(allData.length != 0){
            res.status(200).json({message: "All Recipe Successfully.", allData})
        }else{
            res.status(404).json({error: "Error not found."})
        }
    }catch(error){
        res.status(500).json({error: "Error not Found."})
    }
})

async function byTitle(title){
    try{
        const titles = await Recipe.findOne({ title: title})
        return titles
    }catch(error){
        console.log(error)
    }
}

app.get("/recipe/:title", async (req, res)=>{
    try{
        const recipeTitle = await byTitle(req.params.title)
        if(recipeTitle.length != 0){
            res.status(200).json({message: "Title Found Successfully.", recipeTitle})
        }else{
            res.status(404).json({error: "Error data not Found."})
        }
    }catch(error){
        res.status(500).json({error:"Error not found."})
    }
} )

async function byAuthor(author){
    try{
        const authors = await Recipe.find({author : author})
        return authors
    }catch(error){
        console.log(error)
    }
}


app.get("/recipe/author/:author", async (req, res)=>{
    try{
        const recipeByAuthor = await byAuthor(req.params.author)
        if(recipeByAuthor.length != 0){
            res.status(200).json({message: "Author fetch Successfully", recipeByAuthor})
        }else{
            res.status(404).json({error: "Error Data not found."})
        }
    }catch(error){
        res.status(500).json({error: "Error not found."})
    }
})

async function difficultyLevel(difficulty){
    try{
        const level = await Recipe.find({difficulty: difficulty})
        return level
    }catch(error){
        console.log(error)
    }
}

app.get("/recipe/difficultylevel/:difficulty", async (req, res)=>{
    try{
        const difficultylevel = await difficultyLevel(req.params.difficulty)
        if(difficultylevel.length != 0){
            res.status(200).json({message: "Difficulty level found Successfully.", difficultylevel})
        }else{
            res.status(404).json({error: "Error data not found."})
        }
    }catch(error){
        res.status(500).json({error: "Error not found."})
    }
})

async function updateDifficultyLevel(difficultyId, dateToUpdate){
    try{
        const updateRecipe = await Recipe.findByIdAndUpdate(difficultyId, dateToUpdate, {new:true})
        return updateRecipe
    }catch(error){
        console.log(error)
    }
}

app.post("/recipe/difficultyLevel/:levelId", async (req, res)=>{
    try{
        const difficulty = await updateDifficultyLevel(req.params.levelId, req.body)
        if(difficulty){
            res.status(200).json({message: "Updated Successfully.", difficulty})
        }else{
            res.status(404).json({error: "Recipe not found."})
        }
    }catch(error){
        res.status(500).json({error: "Error not found."})
    }
})

async function recipeTime(timeTitle, data){
    try{
        const time = await Recipe.findOneAndUpdate({title: timeTitle}, data, {new: true})
        return time
    }catch(error){
        console.log(error)
    }
}

app.post("/recipe/time/:timeId", async (req, res)=>{
    try{
        const titleTime = await recipeTime(req.params.timeId, req.body)
        if(titleTime){
            res.status(200).json({message: "Time update Successfully.", titleTime})
        }else{
            res.status(404).json({error: "Recipe not found."})
        }
    }catch(error){
        res.status(500).json({error: "Error not found."})
    }
})

async function deleteRecipe(deleteId, data){
    try{
        const recipeDelete = await Recipe.findByIdAndDelete(deleteId, data, {new: true})
        return recipeDelete
    }catch(error){
        console.log(error)
    }
}

app.delete("/recipe/delete/:deleteId", async (req, res)=>{
    try{
        const deletes = await deleteRecipe(req.params.deleteId)
        if(deletes){
            res.status(200).json({message: "Recipe Deleted Successfully.", deletes})
        }else{
            res.status(404).json({error: "Recipe not found."})
        }
    }catch(error){
        res.status(500).json({error: "Error not found."})
    }
})

const PORT = 6000
app.listen(PORT, ()=>{
    console.log(`Server is running on ${PORT}`)
})