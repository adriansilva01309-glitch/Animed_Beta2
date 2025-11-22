import { User } from "../models/index.js";

const UsersController = {
  async index(req, res) {
    try {
      const users = await User.findAll();
      return res.json(users);
    } catch (err) {
      return res.status(500).json({ error: "Erro ao listar usuários." });
    }
  },

  async show(req, res) {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user)
        return res.status(404).json({ error: "Usuário não encontrado." });
      return res.json(user);
    } catch (err) {
      return res.status(500).json({ error: "Erro ao buscar usuário." });
    }
  },

  async create(req, res) {
    try {
      const { nome, email, telefone } = req.body;

      const newUser = await User.create({ nome, email, telefone });
      return res.status(201).json(newUser);
    } catch (err) {
      return res.status(500).json({ error: "Erro ao criar usuário." });
    }
  },

  async update(req, res) {
    try {
      const { nome, email, telefone } = req.body;
      const user = await User.findByPk(req.params.id);

      if (!user)
        return res.status(404).json({ error: "Usuário não encontrado." });

      await user.update({ nome, email, telefone });

      return res.json(user);
    } catch (err) {
      return res.status(500).json({ error: "Erro ao atualizar usuário." });
    }
  },

  async delete(req, res) {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user)
        return res.status(404).json({ error: "Usuário não encontrado." });

      await user.destroy();
      return res.json({ message: "Usuário removido com sucesso." });
    } catch (err) {
      return res.status(500).json({ error: "Erro ao deletar usuário." });
    }
  },
};

export default UsersController;
