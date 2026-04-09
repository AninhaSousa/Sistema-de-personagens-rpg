const { CharacterMySQL, syncTable } = require('../models/mysql/Character');
const CharacterMongo = require('../models/mongodb/Character');

// Serviço que gerencia operações em ambos os bancos simultaneamente
class DatabaseService {
  
  // Criar personagem em ambos os bancos
  async createCharacter(data) {
    try {
      // Criar no MySQL
      const mysqlCharacter = await CharacterMySQL.create(data);
      
      // Criar no MongoDB (sem o id pois será gerado automaticamente)
      const mongoData = { ...data };
      const mongoCharacter = await CharacterMongo.create(mongoData);
      
      return {
        mysql: mysqlCharacter.toJSON(),
        mongodb: mongoCharacter.toJSON()
      };
    } catch (error) {
      throw new Error(`Erro ao criar personagem: ${error.message}`);
    }
  }
  
  // Listar todos os personagens de ambos os bancos
  async getAllCharacters() {
    try {
      const [mysqlCharacters, mongodbCharacters] = await Promise.all([
        CharacterMySQL.findAll({ order: [['id', 'ASC']] }),
        CharacterMongo.find().sort({ id: 1 })
      ]);
      
      return {
        mysql: mysqlCharacters.map(c => c.toJSON()),
        mongodb: mongodbCharacters
      };
    } catch (error) {
      throw new Error(`Erro ao listar personagens: ${error.message}`);
    }
  }
  
  // Buscar personagem por ID em ambos os bancos
  async getCharacterById(id) {
    try {
      const [mysqlCharacter, mongodbCharacter] = await Promise.all([
        CharacterMySQL.findByPk(id),
        CharacterMongo.findOne({ id: parseInt(id) })
      ]);
      
      if (!mysqlCharacter && !mongodbCharacter) {
        throw new Error('Personagem não encontrado em nenhum banco');
      }
      
      return {
        mysql: mysqlCharacter ? mysqlCharacter.toJSON() : null,
        mongodb: mongodbCharacter ? mongodbCharacter.toJSON() : null
      };
    } catch (error) {
      throw new Error(`Erro ao buscar personagem: ${error.message}`);
    }
  }
  
  // Atualizar personagem em ambos os bancos
  async updateCharacter(id, data) {
    try {
      // Atualizar MySQL
      const mysqlCharacter = await CharacterMySQL.findByPk(id);
      if (mysqlCharacter) {
        await mysqlCharacter.update(data);
      }
      
      // Atualizar MongoDB
      const mongodbCharacter = await CharacterMongo.findOne({ id: parseInt(id) });
      if (mongodbCharacter) {
        Object.assign(mongodbCharacter, data);
        await mongodbCharacter.save();
      }
      
      if (!mysqlCharacter && !mongodbCharacter) {
        throw new Error('Personagem não encontrado para atualização');
      }
      
      return {
        mysql: mysqlCharacter ? mysqlCharacter.toJSON() : null,
        mongodb: mongodbCharacter ? mongodbCharacter.toJSON() : null
      };
    } catch (error) {
      throw new Error(`Erro ao atualizar personagem: ${error.message}`);
    }
  }
  
  // Deletar personagem em ambos os bancos
  async deleteCharacter(id) {
    try {
      const results = {
        mysql: false,
        mongodb: false
      };
      
      // Deletar MySQL
      const mysqlDeleted = await CharacterMySQL.destroy({
        where: { id }
      });
      results.mysql = mysqlDeleted > 0;
      
      // Deletar MongoDB
      const mongodbDeleted = await CharacterMongo.deleteOne({ id: parseInt(id) });
      results.mongodb = mongodbDeleted.deletedCount > 0;
      
      if (!results.mysql && !results.mongodb) {
        throw new Error('Personagem não encontrado para deleção');
      }
      
      return results;
    } catch (error) {
      throw new Error(`Erro ao deletar personagem: ${error.message}`);
    }
  }
  
  // Sincronizar tabela MySQL
  async syncMySQL() {
    await syncTable();
  }
}

module.exports = new DatabaseService();