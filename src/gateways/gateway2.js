const axios = require("axios")
const env = require("../config/env")
const GatewayInterface = require("./gateway.interface")

class Gateway2 extends GatewayInterface {

  constructor() {
    super()

    this.client = axios.create({
      baseURL: env.GATEWAY_2_URL,
      timeout: 5000,
      headers: {
        "Gateway-Auth-Token": env.GATEWAY_2_TOKEN,
        "Gateway-Auth-Secret": env.GATEWAY_2_SECRET
      }
    })

  }

  async charge(data) {

    try {

      const response = await this.client.post("/transacoes", {
        valor: data.amount,
        nome: data.name,
        email: data.email,
        numeroCartao: data.cardNumber,
        cvv: data.cvv
      })

      return {
        id: response.data.id,
        status: response.data.status
      }

    } catch (error) {

      throw new Error(`Gateway2 charge failed: ${error.message}`)

    }

  }

  async refund(id) {

    try {

      await this.client.post("/transacoes/reembolso", { id })

      return { success: true }

    } catch (error) {

      throw new Error(`Gateway2 refund failed: ${error.message}`)

    }

  }

}

module.exports = Gateway2