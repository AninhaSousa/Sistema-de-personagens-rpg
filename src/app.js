const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { sequelize } = require('./config/mysql');
const { connectMongoDB } = require('./config/mongodb');
const characterRoutes = require('./routes/characterRoutes');
const { syncTable } = require('./models/mysql/Character');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rotas
app.use('/api', characterRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date(),
    services: {
      mysql: 'configured',
      mongodb: 'configured'
    }
  });
});

// Retry MySQL
const waitForMySQL = async (retries = 10) => {
  while (retries) {
    try {
      await sequelize.authenticate();
      console.log('✅ MySQL conectado!');
      return;
    } catch (err) {
      console.log('⏳ Esperando MySQL subir...');
      retries--;
      await new Promise(res => setTimeout(res, 3000));
    }
  }
  throw new Error('❌ MySQL não respondeu');
};

// Retry Mongo
const waitForMongo = async (retries = 10) => {
  while (retries) {
    try {
      await connectMongoDB();
      return;
    } catch (err) {
      console.log('⏳ Esperando MongoDB subir...');
      retries--;
      await new Promise(res => setTimeout(res, 3000));
    }
  }
  throw new Error('❌ MongoDB não respondeu');
};

// Inicialização
const startServer = async () => {
  try {
    await waitForMySQL();
    await syncTable();

    await waitForMongo();

    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error.message);
    process.exit(1);
  }
};

startServer();