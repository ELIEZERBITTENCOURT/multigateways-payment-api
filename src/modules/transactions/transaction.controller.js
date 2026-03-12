const service = require("./transaction.service")

class TransactionController {

  async create(req, res) {

    try {

      const transaction = await service.create(req.body)

      res.json(transaction)

    } catch (error) {

      res.status(400).json({ error: error.message })

    }

  }

  async list(req, res) {

    const transactions = await service.list()

    res.json(transactions)

  }

  async details(req, res) {

    const transaction = await service.details(req.params.id)

    res.json(transaction)

  }

  async refund(req, res) {

    try {

      const transaction = await service.refund(req.params.id)

      res.json(transaction)

    } catch (error) {

      res.status(400).json({
        error: error.message
      })

    }

  }


}

module.exports = new TransactionController()