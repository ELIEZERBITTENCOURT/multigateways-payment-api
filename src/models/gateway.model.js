const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const Gateway = sequelize.define("Gateway", {

  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false
  },

  isActive: {
  type: DataTypes.BOOLEAN,
  defaultValue: true,
  field: "is_active"
  },

  priority: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  }

}, {
  tableName: "gateways"
})

module.exports = Gateway