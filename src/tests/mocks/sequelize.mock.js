const mockModels = {

  User: {
    findOne: jest.fn(),
    create: jest.fn()
  },

  Product: {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn()
  },

  Client: {
    create: jest.fn(),
    findOne: jest.fn()
  },

  Gateway: {
    findAll: jest.fn(),
    update: jest.fn()
  },

  Transaction: {
    create: jest.fn(),
    findOne: jest.fn(),
    findAll: jest.fn()
  },

  TransactionProduct: {
    create: jest.fn()
  }

}

module.exports = mockModels