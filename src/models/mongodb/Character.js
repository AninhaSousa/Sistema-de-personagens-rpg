const mongoose = require('mongoose');

// Definição do schema para MongoDB
const characterSchema = new mongoose.Schema({
  // MongoDB usa _id por padrão, mas vamos manter compatibilidade
  id: {
    type: Number,
    unique: true
  },
  nome: {
    type: String,
    required: [true, 'Nome é obrigatório'],
    minlength: [2, 'Nome deve ter pelo menos 2 caracteres'],
    maxlength: [100, 'Nome deve ter no máximo 100 caracteres']
  },
  classe: {
    type: String,
    required: true,
    enum: ['Guerreiro', 'Mago', 'Arqueiro', 'Ladino', 'Clerigo']
  },
  nivel: {
    type: Number,
    required: true,
    default: 1,
    min: 1,
    max: 100
  },
  forca: {
    type: Number,
    required: true,
    default: 10,
    min: 1,
    max: 100
  },
  inteligencia: {
    type: Number,
    required: true,
    default: 10,
    min: 1,
    max: 100
  }
}, {
  timestamps: true, // Adiciona createdAt e updatedAt
  collection: 'characters'
});

// Middleware para gerar ID sequencial antes de salvar
characterSchema.pre('save', async function(next) {
  if (this.isNew) {
    const lastCharacter = await mongoose.model('CharacterMongo').findOne().sort({ id: -1 });
    this.id = lastCharacter ? lastCharacter.id + 1 : 1;
  }
  next();
});

// Criação do modelo
const CharacterMongo = mongoose.model('CharacterMongo', characterSchema);

module.exports = CharacterMongo;