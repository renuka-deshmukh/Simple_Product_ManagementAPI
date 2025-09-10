const categories = require('../data/categories')

const getAllCategories = (req, res) => {
    res.status(200).send({categories:categories})
}

const getCategoryById = (req, res) => {}

function createCategory(req, res){
     console.log(req.body)
     newCategory = {
        id: categories.length + 1,
        name: req.body.name,
    }

    categories.push(newCategory)
    res.status(200).send({msg:"Category added successfully..!"})
}

module.exports ={
    getAllCategories,
    getCategoryById,
    createCategory
}