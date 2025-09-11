const categories = require('../data/categories')

const getAllCategories = (req, res) => {
    res.status(200).send({categories:categories})
}

function getCategoryById(req, res){
    const ID = req.params.ID;
    const index = categories.findIndex((b)=>b.id == ID)

    if(index == -1){
        res.status(400).send({msg:"category not found", success:false})
    }else{

    const category = categories.find((b)=> b.id == ID) 
    res.status(200).send({category:category, status:true})
    }
    
}

function createCategory(req, res){
     console.log(req.body)
     newCategory = {
        id: categories.length + 1,
        name: req.body.name,
    }

    categories.push(newCategory)
    res.status(200).send({msg:"Category added successfully..!"})
}

function deleteCategory(req, res){
    const ID = req.params.ID
    const index = categories.findIndex((c)=> c.id == ID)

    if(index == -1){
        res.status(400).send({msg:'Category not find'})
    }else{
        categories.splice(index, 1)
       res.status(200).send({msg:'category deleted successfully...'}) 
    }
    
}

module.exports ={
    getAllCategories,
    getCategoryById,
    createCategory,
    deleteCategory
}