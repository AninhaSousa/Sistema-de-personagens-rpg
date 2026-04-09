const characterService = require('../services/characterService');

class CharacterController {
  
  // Criar personagem
  async create(req, res) {
    try {
      const { nome, classe, nivel, forca, inteligencia } = req.body;
      
      // Validação básica
      if (!nome || !classe) {
        return res.status(400).json({
          error: 'Nome e classe são obrigatórios'
        });
      }
      
      const result = await characterService.createCharacter({
        nome,
        classe,
        nivel: nivel || 1,
        forca: forca || 10,
        inteligencia: inteligencia || 10
      });
      
      res.status(201).json({
        message: 'Personagem criado com sucesso em ambos os bancos',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  }
  
  // Listar todos
  async findAll(req, res) {
    try {
      const characters = await characterService.getAllCharacters();
      
      res.json({
        message: 'Personagens recuperados com sucesso',
        data: characters
      });
    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }
  }
  
  // Buscar por ID
  async findById(req, res) {
    try {
      const { id } = req.params;
      const character = await characterService.getCharacterById(id);
      
      res.json({
        message: 'Personagem encontrado',
        data: character
      });
    } catch (error) {
      if (error.message.includes('não encontrado')) {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }
  
  // Atualizar
  async update(req, res) {
    try {
      const { id } = req.params;
      const { nome, classe, nivel, forca, inteligencia } = req.body;
      
      const result = await characterService.updateCharacter(id, {
        nome,
        classe,
        nivel,
        forca,
        inteligencia
      });
      
      res.json({
        message: 'Personagem atualizado com sucesso',
        data: result
      });
    } catch (error) {
      if (error.message.includes('não encontrado')) {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }
  
  // Deletar
  async delete(req, res) {
    try {
      const { id } = req.params;
      const result = await characterService.deleteCharacter(id);
      
      res.json({
        message: 'Personagem deletado com sucesso',
        deleted: result
      });
    } catch (error) {
      if (error.message.includes('não encontrado')) {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new CharacterController();