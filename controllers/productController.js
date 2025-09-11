const products = require('../data/products')
const categories = require('../data/categories')

const getAllProducts = (req, res) => {
    res.status(200).send({ products: products })

}

const getProductById = (req, res) => {
    const ID = req.params.ID;
    const index = products.findIndex((b) => b.id == ID)

    if (index == -1) {
        res.status(400).send({ msg: "product not found", success: false })
    } else {

        const product = products.find((b) => b.id == ID)
        res.status(200).send({ product: product, status: true })
    }

}
// const productId = parseInt(req.params.productId)
// const categoryId = parseInt(req.params.categoryId) 

// const cat = categories.find((c) => c.id === categoryId)
// if (!cat) {
//     return res.status(404).send({ msg: "Category not found" })
// }

// const product = products.find(
//     (p) => p.id === productId && p.categoryID === categoryId
// )

// if (!product) {
//     return res.status(404).send({ msg: "Product not found in this category" })
// }

// res.status(200).send({
//     ...product,
//     category: cat
// })


function createProduct(req, res) {
    cat = categories.find((c) => c.id == req.body.categoryID)
    console.log(cat)

    if (!cat) {
        res.status(400).send({ msg: "Category not found" })
    } else {
        const newProduct = {
            id: Date.now(),
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            stock: req.body.stock,
            categoryID: cat.id,
            brandID: brand.id
        }
        products.push(newProduct)
        res.status(200).send({ msg: "Product added Successfully..." })
    }

}

function updateProduct(req, res) {
    ID = req.params.ID
    const index = products.findIndex((c) => c.id == ID)

    if (index == -1) {
        res.status(400).send({ msg: 'Product not find' })
    } else {
        products[index].name = req.body.name || products[index].name
        res.status(200).send({ msg: 'Product updated successfully...' })
    }

}

function deleteProduct(req, res) {
    const ID = req.params.ID
    const index = products.findIndex((c) => c.id == ID)

    if (index == -1) {
        res.status(400).send({ msg: 'Category not find' })
    } else {
        products.splice(index, 1)
        res.status(200).send({ msg: 'product deleted successfully...' })
    }

}
module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    deleteProduct,
    updateProduct
}