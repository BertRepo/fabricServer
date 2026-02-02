# backend-fabric

A Node.js backend service connecting to a Hyperledger Fabric consortium blockchain network.

## 🚀 Features
- **Hyperledger Fabric Integration**: Interacts with the ledger using `fabric-network` and `fabric-ca-client`.
- **Off-chain Storage**: Manages relational data with `MySQL` via `Sequelize`.
- **Docker Support**: Containerized environment using `pnpm` for package management.
- **RESTful API**: Built with `Express` to handle HTTP requests.

## 🛠️ Tech Stack
- **Runtime**: Node.js (v12.16)
- **Framework**: Express.js
- **Blockchain**: Hyperledger Fabric SDK (`fabric-network`, `fabric-ca-client`)
- **Database**: MySQL2, Sequelize
- **Authentication**: JWT
- **Tools**: pnpm, Docker, Docker Compose

## 📋 Prerequisites
- Node.js >= 12.16
- Docker & Docker Compose
- A running Hyperledger Fabric network
- MySQL Database

## 🛠️ Installation

1. Clone the repository.
2. Install dependencies using `pnpm`:
```bash
pnpm install
```
3. Configure environment variables in a `.env` file (DB connection, Fabric connection profile, etc.).

## 🚦 Usage

### Start Locally

```bash
node ./bin/www
```

### Start with Docker
Build and run the container:

```bash
docker-compose up --build
```

The service will be accessible at `http://localhost:3001` .

## 📁 Project Structure
```bash
.
├── bin/www # Application Entry Point
├── src
│ ├── database/dbconn # Database Configuration
│ └── routes/main # API Route Definitions
├── app.js # Express App Configuration
├── Dockerfile # Docker Image Definition
├── docker-compose.yaml # Container Orchestration
└── package.json # Dependencies
```