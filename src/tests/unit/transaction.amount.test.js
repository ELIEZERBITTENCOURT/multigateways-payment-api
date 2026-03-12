jest.mock("../../models", () => ({
  Product: {
    findAll: jest.fn()
  }
}))

const { Product } = require("../../models")
const TransactionService = require("../../modules/transactions/transaction.service")

describe("Transaction Amount", () => {

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("should calculate correct amount", async () => {

    Product.findAll.mockResolvedValue([
      { id: 1, amount: 100 }
    ])

    const result = await TransactionService.calculateAmount([
      { productId: 1, quantity: 2 }
    ])

    expect(result).toBe(200)

  })

  it("should calculate amount with multiple products", async () => {

    Product.findAll.mockResolvedValue([
      { id: 1, amount: 100 },
      { id: 2, amount: 50 }
    ])

    const result = await TransactionService.calculateAmount([
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 }
    ])

    expect(result).toBe(250)

  })

})