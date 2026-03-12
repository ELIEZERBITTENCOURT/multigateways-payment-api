const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const Transaction = sequelize.define("Transaction", {

  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },

  clientId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: "client_id"
  },

  gatewayId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: "gateway_id"
  },

  externalId: {
    type: DataTypes.STRING,
    field: "external_id"
  },

  status: {
  type: DataTypes.ENUM(
    "PENDING",
    "SUCCESS",
    "FAILED",
    "REFUNDED"
  ),
    defaultValue: "PENDING"
  },

  amount: {
    type: DataTypes.DECIMAL(10,2),
    allowNull: false
  },

  cardLastNumbers: {
    type: DataTypes.STRING(4),
    field: "card_last_numbers"
  }

}, {
  tableName: "transactions"
})

module.exports = Transaction