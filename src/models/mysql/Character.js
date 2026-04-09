const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/mysql');

// Definição do modelo Character para MySQL
const CharacterMySQL = sequelize.define('Character', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Nome é obrigatório' },
      len: { args: [2, 100], msg: 'Nome deve ter entre 2 e 100 caracteres' }
    }
  },
  classe: {
    type: DataTypes.ENUM('Guerreiro', 'Mago', 'Arqueiro', 'Ladino', 'Clerigo'),
    allowNull: false
  },
  nivel: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
    validate: {
      min: { args: 1, msg: 'Nível mínimo é 1' },
      max: { args: 100, msg: 'Nível máximo é 100' }
    }
  },
  forca: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 10,
    validate: {
      min: { args: 1, msg: 'Força mínima é 1' },
      max: { args: 100, msg: 'Força máxima é 100' }
    }
  },
  inteligencia: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 10,
    validate: {
      min: { args: 1, msg: 'Inteligência mínima é 1' },
      max: { args: 100, msg: 'Inteligência máxima é 100' }
    }
  }
}, {
  tableName: 'characters',
  timestamps: true, // Adiciona createdAt e updatedAt
  underscored: true // Usa snake_case nos nomes das colunas
});

// Sincronizar tabela com o banco (cria se não existir)
const syncTable = async () => {
  try {
    await CharacterMySQL.sync({ alter: true });
    console.log('✅ Tabela MySQL sincronizada');
  } catch (error) {
    console.error('❌ Erro ao sincronizar tabela MySQL:', error.message);
  }
};

module.exports = { CharacterMySQL, syncTable };