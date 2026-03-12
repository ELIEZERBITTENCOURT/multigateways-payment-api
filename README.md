# Multi Gateway Payment API

## Descrição
API REST para processamento de pagamentos utilizando múltiplos gateways com fallback automático baseado em prioridade. Caso um gateway falhe, o sistema tenta automaticamente o próximo gateway disponível.

## Tecnologias
Node.js
Express
MySQL
Sequelize
Docker
Jest
Axios
Nodemon
JWT

## Arquitetura
O sistema utiliza:
- **Strategy Pattern** para gateways
- **Factory Pattern** para criação dinâmica de gateways
- **Service Layer**
- **Middleware de autenticação e roles**

Isso permite adicionar novos gateways facilmente sem alterar o fluxo principal de pagamento.

```bash
multi-gateway-payment-api
│
├── src
│   |
│   ├── config
|   |   ├── seeds
|   |   |   └── admin.seed.js
│   │   ├── database.js
│   │   └── env.js
│   |
│   ├── models
|   |   ├── index.js
│   │   ├── user.model.js
│   │   ├── product.model.js
│   │   ├── gateway.model.js
│   │   ├── client.model.js
│   │   ├── transaction.model.js
│   │   └── transactionProduct.model.js
│   |
│   ├── modules
│   │   |
│   │   ├── auth
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   └── auth.routes.js
│   │   │
│   │   ├── users
│   │   │   ├── user.controller.js
│   │   │   ├── user.service.js
│   │   │   ├── user.repository.js
│   │   │   └── user.routes.js
│   │   │
│   │   ├── products
│   │   │   ├── product.controller.js
│   │   │   ├── product.service.js
│   │   │   └── product.routes.js
│   │   │
│   │   ├── gateways
│   │   │   ├── gateway.controller.js
│   │   │   ├── gateway.service.js
│   │   │   └── gateway.routes.js
│   │   │
│   │   ├── transactions
│   │   │   ├── transaction.controller.js
│   │   │   ├── transaction.service.js
│   │   │   └── transaction.routes.js
│   │   │
│   │   └── clients
│   │       ├── client.controller.js
│   │       ├── client.service.js
│   │       └── client.routes.js
│   |
│   ├── gateways
│   │   ├── gateway.interface.js
│   │   ├── gateway.factory.js
│   │   ├── gateway1.js
│   │   └── gateway2.js
│   |
│   ├── middlewares
│   │   ├── auth.middleware.js
│   │   └── role.middleware.js
│   |
│   ├── tests
|   |   ├── integration
|   |   |   ├── auth.test.js
|   |   |   ├── product.test.js
|   |   |   └── transaction.js
│   |   ├── mocks
|   |   |   └── sequelize.mock.js
│   |   └── unit
|   |       ├── gateway.factory.test.js
|   |       ├── gateway.fallback.test.js
|   |       └── transaction.amount.test.js
│   |
|   ├── app.js
|   └── server.js
|
├── .env.example
├── Dockerfile
├── docker-compose.yml
│
├── package.json
└── README.md
```

## Fluxo de pagamento

1. Cliente realiza compra
2. API calcula valor total dos produtos
3. Gateways ativos são carregados por prioridade
4. API tenta processar pagamento
5. Se falhar, tenta próximo gateway
6. Se sucesso, registra transação

## Como rodar

### 1 - Instalar dependências

```bash
npm install
```
### 2 - Subir banco e mocks

```bash
docker-compose up
```
### 3 - Rodar API

```bash
npm run dev
```
## 6 - Rodar Testes

```bash
npm test
```
## Usuário inicial

```bash
email: admin@email.com
senha: admin123
```
## Rotas públicas

```bash
POST /auth/login
GET /products
POST /transactions
```
## Diferenciais da implementação

- fallback automático entre gateways
- arquitetura modular
- testes automatizados
- suporte a múltiplos produtos por transação
- controle de roles

## Licença

Este projeto está sob a licença MIT.

Veja o arquivo [LICENSE](LICENSE) para mais detalhes.