jest.mock("../../models", () => require("../mocks/sequelize.mock"))

const { Product } = require("../../models")
const request = require("supertest")
const jwt = require("jsonwebtoken")
const app = require("../../app")

describe("Products", () => {

  beforeAll(() => {
    process.env.JWT_SECRET = "testsecret"
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("should create product", async () => {

    const token = jwt.sign(
      { id: 1, role: "ADMIN" },
      process.env.JWT_SECRET
    )

    Product.create.mockResolvedValue({
      id: 1,
      name: "Produto Teste",
      amount: 100
    })

    const response = await request(app)
      .post("/products")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Produto Teste",
        amount: 100
      })

    expect(response.statusCode).toBe(201)
    expect(response.body.name).toBe("Produto Teste")

  })

})