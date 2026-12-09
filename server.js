const express = require('express')
const app = express()

app.get('/', (req, res) => {
    res.send('Hello')
})

app.get('/about', (req, res) => {
    res.send('Hello, this is about')
})

app.get('/products', (req, res) => {
    res.json([
        {id: 1, name: 'Dan', price: '1000000'},
        {id: 2, name: 'Schiera', price: '5000000'},
        {id: 3, name: 'Jane', price: '5000000'},
    ])
})

app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id)

    const products = [
        {id: 1, name: 'Dan', price: 1000000},
        {id: 2, name: 'Schiera', price: 5000000},
        {id: 3, name: 'Jane', price: 5000000}
    ]

    const requestedProduct = products.find((product) => product.id === id)
    res.json(requestedProduct)
})

app.listen(3000, () => {
    console.log("The server is running")
})

