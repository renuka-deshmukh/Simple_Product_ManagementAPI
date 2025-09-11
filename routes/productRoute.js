const express = require('express')

const productController = require('../controllers/productController')

const router = express.Router()

router.get('/getAllProducts', productController.getAllProducts)
router.get('/getProductById/:categoryId/:productId', productController.getProductById)
router.post('/createProduct', productController.createProduct)
router.delete('/deleteProduct',productController.deleteProduct)

module.exports = router