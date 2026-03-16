const express = require("express");
const router = express.Router();
const { getAllDepartamentos } = require("../controllers/departamentoController");

router.get("/", getAllDepartamentos);

module.exports = router;