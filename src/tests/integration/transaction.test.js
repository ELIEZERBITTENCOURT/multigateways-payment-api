jest.mock("../../models", () => ({
  Product: {
    findAll: jest.fn()
  },
  Gateway: {
    findAll: jest.fn()
  },
  Transaction: {
    create: jest.fn()
  },
  TransactionProduct: {
    create: jest.fn()
  }
}))

jest.mock("../../gateways/gateway.factory", () => ({
  create: () => ({
    charge: jest.fn().mockResolvedValue({ id: "external-123" }),
    refund: jest.fn()
  })
}))

const { Product, Gateway, Transaction, TransactionProduct } = require("../../models")
const request = require("supertest")
const jwt = require("jsonwebtoken")
const app = require("../../app")

describe("Transactions", () => {

  beforeAll(() => {
    process.env.JWT_SECRET = "testsecret"
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("should create transaction", async () => {

    const token = jwt.sign({ id: 1 }, process.env.JWT_SECRET)

    Product.findAll.mockResolvedValue([
      { id: 1, amount: 100 }
    ])

    Gateway.findAll.mockResolvedValue([
      { id: 1, name: "gateway1", is_active: true, priority: 1 }
    ])

    Transaction.create.mockResolvedValue({
      id: 1,
      status: "SUCCESS",
      amount: 200
    })

    TransactionProduct.create.mockResolvedValue({})

    const response = await request(app)
      .post("/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({
        clientId: 1,
        name: "Cliente Teste",
        email: "cliente@email.com",
        cardNumber: "4111111111111111",
        cvv: "123",
        products: [
          { productId: 1, quantity: 2 }
        ]
      })

    expect(response.statusCode).toBe(200)
    expect(response.body.status).toBe("SUCCESS")

  })

})