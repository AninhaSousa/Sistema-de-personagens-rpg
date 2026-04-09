// src/services/characterService.js - VERSÃO MÍNIMA (APENAS CRUD)
const { CharacterMySQL } = require('../models/mysql/Character');
const CharacterMongo = require('../models/mongodb/Character');

class CharacterService {
  
  // Criar personagem em ambos os bancos
  async createCharacter(data) {
    try {
      const mysqlCharacter = await CharacterMySQL.create(data);
      const mongoCharacter = await CharacterMongo.create(data);
      
      return {
        mysql: mysqlCharacter.toJSON(),
        mongodb: mongoCharacter.toJSON()
      };
    } catch (error) {
      throw new Error(`Erro ao criar personagem: ${error.message}`);
    }
  }
  
  // Listar todos
  async getAllCharacters() {
    try {
      const [mysqlCharacters, mongodbCharacters] = await Promise.all([
        CharacterMySQL.findAll(),
        CharacterMongo.find()
      ]);
      
      return {
        mysql: mysqlCharacters.map(c => c.toJSON()),
        mongodb: mongodbCharacters
      };
    } catch (error) {
      throw new Error(`Erro ao listar personagens: ${error.message}`);
    }
  }
  
  // Buscar por ID
  async getCharacterById(id) {
    try {
      const [mysqlCharacter, mongodbCharacter] = await Promise.all([
        CharacterMySQL.findByPk(id),
        CharacterMongo.findOne({ id: parseInt(id) })
      ]);
      
      if (!mysqlCharacter && !mongodbCharacter) {
        throw new Error('Personagem não encontrado');
      }
      
      return {
        mysql: mysqlCharacter ? mysqlCharacter.toJSON() : null,
        mongodb: mongodbCharacter ? mongodbCharacter.toJSON() : null
      };
    } catch (error) {
      throw new Error(`Erro ao buscar personagem: ${error.message}`);
    }
  }
  
  // Atualizar
  async updateCharacter(id, data) {
    try {
      const mysqlCharacter = await CharacterMySQL.findByPk(id);
      if (mysqlCharacter) await mysqlCharacter.update(data);
      
      const mongodbCharacter = await CharacterMongo.findOne({ id: parseInt(id) });
      if (mongodbCharacter) {
        Object.assign(mongodbCharacter, data);
        await mongodbCharacter.save();
      }
      
      return {
        mysql: mysqlCharacter ? mysqlCharacter.toJSON() : null,
        mongodb: mongodbCharacter ? mongodbCharacter.toJSON() : null
      };
    } catch (error) {
      throw new Error(`Erro ao atualizar personagem: ${error.message}`);
    }
  }
  
  // Deletar
  async deleteCharacter(id) {
    try {
      const mysqlDeleted = await CharacterMySQL.destroy({ where: { id } });
      const mongoDeleted = await CharacterMongo.deleteOne({ id: parseInt(id) });
      
      return {
        mysql: mysqlDeleted > 0,
        mongodb: mongoDeleted.deletedCount > 0
      };
    } catch (error) {
      throw new Error(`Erro ao deletar personagem: ${error.message}`);
    }
  }
}

module.exports = new CharacterService();