const express = require('express')
const app = express()
const mongoose = require("mongoose")
const Product = require('./models/product.model.js')

app.use(express.json())

app.post('/api/products' , async (req,res) => {
    try {
        const product = await Product.create(req.body)
        res.status(200).json(product)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
})

app.get('/api/products' , async (req,res) => {
    try {
        const products = await Product.find({})
        res.status(200).json(products)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
})

// Update a Product

app.put('/api/product/:id' , async (req,res) => {
    try {
        const {id} = req.params
        const product = await Product.findByIdAndUpdate(id, req.body)
        
        const updatedProduct = await Product.findById(id)
        res.status(200).json(updatedProduct)

    } catch (error) {
        res.status(500).json({message : error.message})
    }
})

app.delete('/api/product/:id' , async (req,res) => {
    try {
        const {id} = req.params
        const product = await Product.findByIdAndDelete(id)
        res.status(200).json({message : "Product Deleted Successfully"})

    } catch (error) {
        res.status(500).json({message: error.message})
    }
} )


























mongoose.connect("mongodb+srv://admin:admin123@crudpaperprep.m59kxhc.mongodb.net/?appName=CRUDPaperPrep")
.then(() => {
    console.log("Database Connected Successfully")

    app.listen(2000 , () => {
    console.log("Server is running on port 2000")
})
})
.catch(() => {
    console.log("Database Connection Failed")
})