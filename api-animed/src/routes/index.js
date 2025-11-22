import express from "express";

import UsersController from "../controller/userController.js";
import VeterinariosController from "../controller/veterinarioController.js";
import ServicosController from "../controller/servicoController.js";
import ConsultasController from "../controller/consultaController.js";

const router = express.Router();

/* -------- USERS -------- */
router.get("/users", UsersController.index);
router.get("/users/:id", UsersController.show);
router.post("/users", UsersController.create);
router.put("/users/:id", UsersController.update);
router.delete("/users/:id", UsersController.delete);

/* -------- VETERINÁRIOS -------- */
router.get("/veterinarios", VeterinariosController.index);
router.get("/veterinarios/:id", VeterinariosController.show);
router.post("/veterinarios", VeterinariosController.create);
router.put("/veterinarios/:id", VeterinariosController.update);
router.delete("/veterinarios/:id", VeterinariosController.delete);

/* -------- SERVIÇOS -------- */
router.get("/servicos", ServicosController.index);
router.get("/servicos/:id", ServicosController.show);
router.post("/servicos", ServicosController.create);
router.put("/servicos/:id", ServicosController.update);
router.delete("/servicos/:id", ServicosController.delete);

/* -------- CONSULTAS -------- */
router.get("/consultas", ConsultasController.index);
router.get("/consultas/:id", ConsultasController.show);
router.post("/consultas", ConsultasController.create);
router.put("/consultas/:id", ConsultasController.update);
router.delete("/consultas/:id", ConsultasController.delete);

export default router;
