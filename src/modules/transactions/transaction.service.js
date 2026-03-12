const { Product, Gateway, Transaction, TransactionProduct } = require("../../models")
const GatewayFactory = require("../../gateways/gateway.factory")

class TransactionService {

  async calculateAmount(productsInput) {

    const products = await Product.findAll({
      where: {
        id: productsInput.map(p => p.productId)
      }
    })

    let total = 0

    productsInput.forEach(item => {

      const product = products.find(p => p.id === item.productId)

      if (!product) {
        throw new Error("Product not found")
      }

      total += product.amount * item.quantity

    })

    return total

  }

  async create(data) {

    const total = await this.calculateAmount(data.products)

    const gateways = await Gateway.findAll({
      where: { isActive: true },
      order: [["priority", "ASC"]]
    })

    for (const gateway of gateways) {

      try {

        const provider = GatewayFactory.create(gateway.name)

        const result = await provider.charge({
          amount: total,
          name: data.name,
          email: data.email,
          cardNumber: data.cardNumber,
          cvv: data.cvv
        })

        const transaction = await Transaction.create({
          clientId: data.clientId,
          gatewayId: gateway.id,
          externalId: result.id || "external",
          status: "SUCCESS",
          amount: total,
          cardLastNumbers: data.cardNumber.slice(-4)
        })

        for (const item of data.products) {

          await TransactionProduct.create({
            transactionId: transaction.id,
            productId: item.productId,
            quantity: item.quantity
          })

        }

        return transaction

      } catch (error) {

        console.log(`Gateway ${gateway.name} failed`, error.message)

      }

    }

    throw new Error("All gateways failed")

  }

  async list() {

    return await Transaction.findAll({
      include: ["products"]
    })

  }

  async details(id) {

    return await Transaction.findByPk(Number(id), {
      include: ["products"]
    })

  }

  async refund(id) {

    const transaction = await Transaction.findByPk(Number(id), {
      include: ["gateway"]
    })

    if (!transaction) {
      throw new Error("Transaction not found")
    }

    const provider = GatewayFactory.create(transaction.gateway.name)

    await provider.refund(transaction.externalId)

    await transaction.update({
      status: "REFUNDED"
    })

    return transaction

  }

}

module.exports = new TransactionService()