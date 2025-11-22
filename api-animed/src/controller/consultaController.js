import { Consulta, User, Veterinario, Servico } from "../models/index.js";

class ConsultaController {
  async index(req, res) {
    try {
      const consultas = await Consulta.findAll({
        include: [User, Veterinario, Servico],
      });
      return res.json(consultas);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao listar consultas." });
    }
  }

  async show(req, res) {
    try {
      const consulta = await Consulta.findByPk(req.params.id, {
        include: [User, Veterinario, Servico],
      });

      if (!consulta)
        return res.status(404).json({ error: "Consulta não encontrada." });

      return res.json(consulta);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao buscar consulta." });
    }
  }

  async create(req, res) {
    try {
      const {
        dataHora,
        status,
        observacoes,
        userId,
        veterinarioId,
        servicoId,
        petId,
      } = req.body;

      const newConsulta = await Consulta.create({
        dataHora,
        status,
        observacoes,
        userId,
        veterinarioId,
        servicoId,
        petId,
      });

      return res.status(201).json(newConsulta);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao criar consulta." });
    }
  }

  async update(req, res) {
    try {
      const {
        dataHora,
        status,
        observacoes,
        userId,
        veterinarioId,
        servicoId,
        petId,
      } = req.body;

      const consulta = await Consulta.findByPk(req.params.id);

      if (!consulta)
        return res.status(404).json({ error: "Consulta não encontrada." });

      await consulta.update({
        dataHora,
        status,
        observacoes,
        userId,
        veterinarioId,
        servicoId,
        petId,
      });

      return res.json(consulta);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao atualizar consulta." });
    }
  }

  async delete(req, res) {
    try {
      const consulta = await Consulta.findByPk(req.params.id);

      if (!consulta)
        return res.status(404).json({ error: "Consulta não encontrada." });

      await consulta.destroy();
      return res.json({ message: "Consulta removida com sucesso." });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao deletar consulta." });
    }
  }
}

export default new ConsultaController();
