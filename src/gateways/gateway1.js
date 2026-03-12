const axios = require("axios")
const env = require("../config/env")
const GatewayInterface = require("./gateway.interface")

class Gateway1 extends GatewayInterface {

  constructor() {
    super()
    this.baseURL = env.GATEWAY_1_URL
    this.email = env.GATEWAY_1_EMAIL
    this.apiToken = env.GATEWAY_1_TOKEN
    this.token = null
  }
 
  async getToken() {

    if (!this.token) {
      await this.login()
    }

    return this.token

  }

  async login() {

    try {

      const response = await axios.post(`${this.baseURL}/login`, {
        email: this.email,
        token: this.apiToken
      }, { timeout: 5000 })

      this.token = response.data.token

    } catch (error) {

      throw new Error(`Gateway1 login failed: ${error.message}`)

    }

  }

  async charge(data) {

    const token = await this.getToken()

    try {
      const response = await axios.post(
        `${this.baseURL}/transactions`,
        {
          amount: data.amount,
          name: data.name,
          email: data.email,
          cardNumber: data.cardNumber,
          cvv: data.cvv
        },
        {
          headers: {
            Authorization: `Bearer ${this.token}`
          },
          timeout: 5000
        }
      )

      return {
        id: response.data.id,
        status: response.data.status
      }
    } catch (error) {
      throw new Error(`Gateway1 charge failed: ${error.message}`)
    }
  }

  async refund(id) {

    const token = await this.getToken()

    try {

      await axios.post(
        `${this.baseURL}/transactions/${id}/charge_back`,
        {},
        {
          headers: {
            Authorization: `Bearer ${this.token}`
          },
          timeout: 5000
        }
      )

      return {
        success: true
      }

    } catch (error) {

      throw new Error(`Gateway1 refund failed: ${error.message}`)

    }

  }

}

module.exports = Gateway1 