const { Gateway } = require("../../models")

class GatewayService {

  async findGateway(id) {

    const gateway = await Gateway.findByPk(Number(id))

    if (!gateway) {
      throw new Error("Gateway not found")
    }

    return gateway

  }

  async activate(id, active) {

    const gateway = await this.findGateway(id)

    await gateway.update({ isActive: active })

    return {
      id: gateway.id,
      name: gateway.name,
      priority: gateway.priority,
      isActive: gateway.isActive
    }

  }

  async changePriority(id, priority) {

    if (priority < 1) {
      throw new Error("Priority must be greater than 0")
    }

    const gateway = await this.findGateway(id)

    await gateway.update({ priority })

    return {
      id: gateway.id,
      name: gateway.name,
      priority: gateway.priority,
      isActive: gateway.isActive
    }

  }

  async list() {

    const gateways = await Gateway.findAll({
      where: { isActive: true },
      order: [["priority", "ASC"]],
      attributes: ["id", "name", "priority", "isActive"]
    })

    return gateways

  }

}

module.exports = new GatewayService()