const service = require("./gateway.service")

class GatewayController {

  async activate(req, res) {

    const gateway = await service.activate(
      req.params.id,
      req.body.isActive
    )

    res.json(gateway)

  }

  async priority(req, res) {

    const gateway = await service.changePriority(
      req.params.id,
      req.body.priority
    )

    res.json(gateway)

  }

  async list(req, res) {

    const gateways = await service.list()

    res.json(gateways)

  }

}

module.exports = new GatewayController()