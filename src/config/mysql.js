const { Sequelize } = require('sequelize');
require('dotenv').config();

// Criação da conexão com MySQL usando Sequelize
const sequelize = new Sequelize(
  process.env.MYSQL_DATABASE,
  process.env.MYSQL_USER,
  process.env.MYSQL_PASSWORD,
  {
    host: process.env.MYSQL_HOST,
    dialect: 'mysql',
    port: process.env.MYSQL_PORT,
    logging: false, // Desabilita logs SQL no console
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Função para testar conexão
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL conectado com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao conectar MySQL:', error.message);
  }
};

module.exports = { sequelize, testConnection };