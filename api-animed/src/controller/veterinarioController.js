import { Veterinario } from "../models/index.js";

const VeterinariosController = {
  async index(req, res) {
    try {
      const veterinarios = await Veterinario.findAll();
      return res.json(veterinarios);
    } catch (err) {
      console.error("ERRO NO CONTROLLER VETERINARIOS:", err);
      return res.status(500).json({ error: err.message });
    }
  },

  async show(req, res) {
    try {
      const vet = await Veterinario.findByPk(req.params.id);
      if (!vet)
        return res.status(404).json({ error: "Veterinário não encontrado." });
      return res.json(vet);
    } catch (err) {
      console.error("ERRO NO CONTROLLER VETERINARIOS:", err);
      return res.status(500).json({ error: err.message });
    }
  },

  async create(req, res) {
    try {
      const { nome, email, telefone, especialidade, crmv, endereco } = req.body;

      const newVet = await Veterinario.create({
        nome,
        email,
        telefone,
        especialidade,
        crmv,
        endereco,
      });

      return res.status(201).json(newVet);
    } catch (err) {
      console.error("ERRO NO CONTROLLER VETERINARIOS:", err);
      return res.status(500).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const { nome, email, telefone, especialidade, crmv, endereco } = req.body;

      const vet = await Veterinario.findByPk(req.params.id);
      if (!vet)
        return res.status(404).json({ error: "Veterinário não encontrado." });

      await vet.update({
        nome,
        email,
        telefone,
        especialidade,
        crmv,
        endereco,
      });

      return res.json(vet);
    } catch (err) {
      console.error("ERRO NO CONTROLLER VETERINARIOS:", err);
      return res.status(500).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      const vet = await Veterinario.findByPk(req.params.id);
      if (!vet)
        return res.status(404).json({ error: "Veterinário não encontrado." });

      await vet.destroy();
      return res.json({ message: "Veterinário removido com sucesso." });
    } catch (err) {
      console.error("ERRO NO CONTROLLER VETERINARIOS:", err);
      return res.status(500).json({ error: err.message });
    }
  },
};

export default VeterinariosController;
