const app = require("./app")
const env = require("./config/env")
const createAdmin = require("./config/seeds/admin.seed")

const { sequelize } = require("./models")

async function startServer() {
  try {

    await sequelize.authenticate()
    console.log("Database connected")

    await sequelize.sync()
    console.log("Tables synchronized")

    await createAdmin()

    app.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT}`)
    })

  } catch (error) {
    console.error("Failed to start server:", error)
  }
}

startServer()