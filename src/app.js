const express = require("express")

const authRoutes = require("./modules/auth/auth.routes")
const productRoutes = require("./modules/products/product.routes")
const transactionRoutes = require("./modules/transactions/transaction.routes")
const userRoutes = require("./modules/users/user.routes")
const clientRoutes = require("./modules/clients/client.routes")
const gatewayRoutes = require("./modules/gateways/gateway.routes")

const app = express()

app.use(express.json())

// Rotas
app.use("/auth", authRoutes)
app.use("/users", userRoutes)
app.use("/clients", clientRoutes)
app.use("/products", productRoutes)
app.use("/transactions", transactionRoutes)
app.use("/gateways", gatewayRoutes)

// Middleware de erro JSON
app.use((err, req, res, next) => {

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      error: "Invalid JSON format"
    })
  }

  next(err)

})

module.exports = app