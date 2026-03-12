const { User } = require("../../models")
const bcrypt = require("bcrypt")

class UserService {

  async create(data) {

    const hash = await bcrypt.hash(data.password, 10)

    const user = await User.create({
      email: data.email,
      password: hash,
      role: data.role
    })

    return {
      id: user.id,
      email: user.email,
      role: user.role
    }

  }

  async list() {

    return await User.findAll({
      attributes: ["id", "email", "role"]
    })

  }

  async delete(id) {

    const deleted = await User.destroy({
      where: { id: Number(id) }
    })

    if (!deleted) {
      throw new Error("User not found")
    }

    return true

  }

}

module.exports = new UserService()