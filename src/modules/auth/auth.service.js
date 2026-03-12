const { User } = require("../../models")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

class AuthService {

  async login(email, password) {

    const user = await User.findOne({
      where: { email },
      attributes: ["id", "email", "password", "role"]
    })

    if (!user) {
      throw new Error("User not found")
    }

    const match = await bcrypt.compare(password, user.password)

    if (!match) {
      throw new Error("Invalid credentials")
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    )

    return { token }

  }

}

module.exports = new AuthService()