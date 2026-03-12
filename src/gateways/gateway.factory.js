const Gateway1 = require("./gateway1")
const Gateway2 = require("./gateway2")

const gateways = {
  gateway1: Gateway1,
  gateway2: Gateway2
}

class GatewayFactory {

  static create(name) {
    const Gateway = gateways[name]
    if (!Gateway) {
      throw new Error(`Gateway ${name} not supported`)
    }

    return new Gateway()

  }

}

module.exports = GatewayFactory