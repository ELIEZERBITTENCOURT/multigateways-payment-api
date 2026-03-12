const sequelize = require("../config/database")

const User = require("./user.model")
const Gateway = require("./gateway.model")
const Client = require("./client.model")
const Product = require("./product.model")
const Transaction = require("./transaction.model")
const TransactionProduct = require("./transactionProduct.model")

Client.hasMany(Transaction, { foreignKey: "clientId" })
Transaction.belongsTo(Client, { foreignKey: "clientId" })

Gateway.hasMany(Transaction, { foreignKey: "gatewayId" })
Transaction.belongsTo(Gateway, { foreignKey: "gatewayId" })

Transaction.belongsToMany(Product, {
  through: TransactionProduct,
  foreignKey: "transactionId",
  otherKey: "productId",
  as: "products"
})

Product.belongsToMany(Transaction, {
  through: TransactionProduct,
  foreignKey: "productId",
  otherKey: "transactionId"
})

module.exports = {
  sequelize,
  User,
  Gateway,
  Client,
  Product,
  Transaction,
  TransactionProduct
}