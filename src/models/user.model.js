const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const User = sequelize.define("User", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false
  },

  role: {
    type: DataTypes.ENUM("ADMIN", "USER", "FINANCE", "MANAGER"),
    defaultValue: "USER"
  }

}, {
  tableName: "users",
  timestamps: true,
  defaultScope: {
    attributes: { exclude: ["password"] }
  }
})

module.exports = User