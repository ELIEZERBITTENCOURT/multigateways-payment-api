const { User } = require("../../models")
const bcrypt = require("bcrypt")

async function createAdmin() {

  const adminExists = await User.findOne({
    where: { email: "admin@email.com" }
  })

  if (adminExists) {
    console.log("Admin already exists")
    return
  }

  const password = await bcrypt.hash("123456", 10)

  await User.create({
    email: "admin@email.com",
    password,
    role: "ADMIN"
  })

  console.log("Admin user created")

}

module.exports = createAdmin