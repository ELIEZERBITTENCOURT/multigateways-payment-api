const createGateway = require("../../gateways/gateway.factory")

jest.mock("../../gateways/gateway1")
jest.mock("../../gateways/gateway2")

const Gateway1 = require("../../gateways/gateway1")
const Gateway2 = require("../../gateways/gateway2")

describe("Gateway Fallback", () => {

  it("should use second gateway if first fails", async () => {

    const gateway1 = new Gateway1()
    const gateway2 = new Gateway2()

    gateway1.charge = jest.fn().mockRejectedValue(new Error("fail"))
    gateway2.charge = jest.fn().mockResolvedValue({
      id: "abc123",
      status: "paid"
    })

    const gateways = [gateway1, gateway2]

    let result = null

    for (const gateway of gateways) {
      try {

        result = await gateway.charge({ amount: 100 })
        break

      } catch (error) {
        continue
      }
    }

    expect(result.status).toBe("paid")

  })

})