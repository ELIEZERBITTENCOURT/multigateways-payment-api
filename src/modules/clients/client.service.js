const { Client, Transaction } = require("../../models")

class ClientService {

  async list() {

    return await Client.findAll()

  }

  async details(id) {

    return await Client.findByPk(Number(id), {
      include: [Transaction]
    })

  }

}

module.exports = new ClientService()