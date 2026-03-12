const productService = require("./product.service")

class ProductController {

  async create(req, res, next) {

    try {

      const product = await productService.create(req.body)

      res.status(201).json(product)

    } catch (error) {

      next(error)
    }

  }

  async list(req, res, next) {

    try {

      const products = await productService.list()

      res.json(products)

    } catch (error) {

      next(error)
    }

  }

}

module.exports = new ProductController()