const GatewayFactory = require("../../gateways/gateway.factory")
const Gateway1 = require("../../gateways/gateway1")

describe("GatewayFactory", () => {

  it("should create gateway1 instance", () => {

    const gateway = GatewayFactory.create("gateway1")

    expect(gateway).toBeInstanceOf(Gateway1)

  })

  it("should throw error for unsupported gateway", () => {

    expect(() => {
      GatewayFactory.create("gatewayX")
    }).toThrow("not supported")

  })

})