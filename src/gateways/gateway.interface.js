class GatewayInterface {

  async charge(paymentData) {
    throw new Error("Charge method not implemented")
  }

  async refund(transactionId) {
    throw new Error("Refund method not implemented")
  }

}

module.exports = GatewayInterface