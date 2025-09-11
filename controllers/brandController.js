const brands = require('../data/brands')
const products = require('../data/products')

const getAllBrands = (req, res) => {
    res.status(200).send({ brands: brands })
}

function getBrandById(req, res) {
    const ID = req.params.ID;
    const index = brands.findIndex((b) => b.id == ID)

    if (index == -1) {
        res.status(400).send({ msg: "brand not found", success: false })
    } else {

        const Brand = brands.find((b) => b.id == ID)
        res.status(200).send({ Brand: Brand, status: true })
    }

}

function createBrand(req, res) {
    console.log(req.body)
    newBrand = {
        id: brands.length + 1,
        name: req.body.name,
    }

    brands.push(newBrand)
    res.status(200).send({ msg: "Brand added successfully..!" })
}

function updateBrand(req, res) {
   const ID = req.params.ID
    const index = brands.findIndex((c) => c.id == ID)

    if (index == -1) {
        res.status(400).send({ msg: 'Brand not find' })
    } else {
        brands[index].name = req.body.name || brands[index].name
        res.status(200).send({ msg: 'Brand updated successfully...' })
    }

}

function deleteBrand(req, res) {
    const ID = parseInt(req.params.ID)

    const index = brands.findIndex((b) => b.id === ID)
    if (index === -1) {
        return res.status(400).send({ msg: 'Brand not found', success: false })
    }

    const hasProducts = products.some((p) => p.brandID === ID)
    if (hasProducts) {
        return res.status(400).send({ msg: 'Brand contains products', success: false })
    }

    brands.splice(index, 1)
    return res.status(200).send({ msg: 'Brand deleted successfully...', success: true })
}




module.exports = {
    getAllBrands,
    getBrandById,
    createBrand,
    deleteBrand,
    updateBrand
}