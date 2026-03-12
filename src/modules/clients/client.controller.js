const service = require("./client.service")

class ClientController {

  async list(req, res) {

    const clients = await service.list()

    res.json(clients)

  }

  async details(req, res) {

    const client = await service.details(req.params.id)

    if (!client) {
      return res.status(404).json({ error: "Client not found" })
    }

    res.json(client)

  }

}

module.exports = new ClientController()