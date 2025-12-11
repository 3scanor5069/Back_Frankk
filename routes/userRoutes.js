const express = require("express");
const { 
  getInventoryHistory, 
  addInventoryHistory,
  getInventoryHistoryByDate,
  getInventorySummary
} = require("../controllers/inventoryHistoryController");
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Obtener historial completo
router.get("/", getInventoryHistory);

// Obtener historial con filtros
router.get("/filtrado", getInventoryHistoryByDate);

// Obtener resumen de movimientos
router.get("/resumen", getInventorySummary);

// Agregar movimiento al historial
router.post("/", addInventoryHistory);

module.exports = router;