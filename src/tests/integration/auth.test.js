jest.mock("../../models", () => ({
  User: {
    findOne: jest.fn()
  }
}))

const { User } = require("../../models")
const request = require("supertest")
const bcrypt = require("bcrypt")
const app = require("../../app")

describe("Auth", () => {

  beforeAll(() => {
    process.env.JWT_SECRET = "testsecret"
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("should login successfully", async () => {

    const hashedPassword = await bcrypt.hash("admin123", 10)

    User.findOne.mockResolvedValue({
      id: 1,
      email: "admin@email.com",
      password: hashedPassword,
      role: "ADMIN"
    })

    const response = await request(app)
      .post("/auth/login")
      .send({
        email: "admin@email.com",
        password: "admin123"
      })

    expect(response.statusCode).toBe(200)
    expect(response.body).toHaveProperty("token")

  })

})