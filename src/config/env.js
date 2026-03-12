require("dotenv").config()

const required = [
  "JWT_SECRET",
  "DATABASE_URL"
]

required.forEach(env => {

  if (!process.env[env]) {
    throw new Error(`Missing env variable: ${env}`)
  }

})

module.exports = {
  PORT: process.env.PORT || 3000,
  JWT_SECRET: process.env.JWT_SECRET,
  DATABASE_URL: process.env.DATABASE_URL,

  GATEWAY_1_URL: process.env.GATEWAY_1_URL,
  GATEWAY_2_URL: process.env.GATEWAY_2_URL,

  GATEWAY_1_EMAIL: process.env.GATEWAY_1_EMAIL,
  GATEWAY_1_TOKEN: process.env.GATEWAY_1_TOKEN,

  GATEWAY_2_TOKEN: process.env.GATEWAY_2_TOKEN,
  GATEWAY_2_SECRET: process.env.GATEWAY_2_SECRET
}