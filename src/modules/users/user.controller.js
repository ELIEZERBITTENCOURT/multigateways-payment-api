const service = require("./user.service")

class UserController {

  async create(req, res) {

    const user = await service.create(req.body)

    res.json(user)

  }

  async list(req, res) {

    const users = await service.list()

    res.json(users)

  }

  async delete(req, res) {

    await service.delete(req.params.id)

    res.json({ message: "User deleted" })

  }

}

module.exports = new UserController()