const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const TransactionProduct = sequelize.define("TransactionProduct", {

  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },

  transactionId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: "transaction_id"
  },

  productId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: "product_id"
  },

  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  }

}, {
  tableName: "transaction_products"
})

module.exports = TransactionProduct