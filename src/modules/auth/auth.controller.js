const authService = require("./auth.service")

class AuthController {

  async login(req, res) {

    try {
      
      const { email, password } = req.body
  
      const result = await authService.login(email, password)

      res.json(result)

    } catch (error) {

      res.status(400).json({ error: error.message })

    }

  }

}

module.exports = new AuthController()