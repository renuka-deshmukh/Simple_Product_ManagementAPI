const express = require('express')
require('dotenv').config()
const productRoute = require('./routes/productRoute')
const categoryRoute = require('./routes/categoryRoute')
const brandRoute = require('./routes/brandRoute')
const { getProductById } = require('./controllers/productController')


const app = express()
const port = process.env.PORT || 3000

app.use(express.json())

app.get('/', (req, res)=> res.send('Hello World..!'))

app.use('/api/product', productRoute)
app.use('/api/category', categoryRoute)
app.use('/api/brand', brandRoute)

app.listen(port, ()=>console.log(`Example app listening on port ${port}!`));