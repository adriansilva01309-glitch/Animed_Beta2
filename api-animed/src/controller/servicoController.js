import { Servico } from "../models/index.js";

const ServicosController = {
  async index(req, res) {
    try {
      const servicos = await Servico.findAll();
      return res.json(servicos);
    } catch (err) {
      return res.status(500).json({ error: "Erro ao listar serviços." });
    }
  },

  async show(req, res) {
    try {
      const servico = await Servico.findByPk(req.params.id);
      if (!servico)
        return res.status(404).json({ error: "Serviço não encontrado." });
      return res.json(servico);
    } catch (err) {
      return res.status(500).json({ error: "Erro ao buscar serviço." });
    }
  },

  async create(req, res) {
    try {
      const { nome, preco, descricao, veterinarioId } = req.body;

      const newServico = await Servico.create({
        nome,
        preco,
        descricao,
        veterinarioId,
      });

      return res.status(201).json(newServico);
    } catch (err) {
      return res.status(500).json({ error: "Erro ao criar serviço." });
    }
  },

  async update(req, res) {
    try {
      const { nome, preco, descricao, veterinarioId } = req.body;

      const servico = await Servico.findByPk(req.params.id);
      if (!servico)
        return res.status(404).json({ error: "Serviço não encontrado." });

      await servico.update({ nome, preco, descricao, veterinarioId });

      return res.json(servico);
    } catch (err) {
      return res.status(500).json({ error: "Erro ao atualizar serviço." });
    }
  },

  async delete(req, res) {
    try {
      const servico = await Servico.findByPk(req.params.id);
      if (!servico)
        return res.status(404).json({ error: "Serviço não encontrado." });

      await servico.destroy();
      return res.json({ message: "Serviço removido com sucesso." });
    } catch (err) {
      return res.status(500).json({ error: "Erro ao deletar serviço." });
    }
  },
};

export default ServicosController;
