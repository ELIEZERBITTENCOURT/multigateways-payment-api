const { Product } = require("../../models")

class ProductService {

  async create(data) {

    return await Product.create(data)

  }

  async list() {

    return await Product.findAll({
      attributes: ["id", "name", "amount"]
    })

  }

}

module.exports = new ProductService()