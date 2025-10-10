//Importaciones
const express = require("express");
const { faker } = require('@faker-js/faker');

//Creación de la instancia
const router = express.Router();

const ServiceCategories = require('../Services/serviceCategories');
const service = new ServiceCategories();

//Endpoint para mostrar todas las categorias
router.get('/',(req,res)=>{
  res.json(service.getAll())
});

//Endpoint para buscar la categoria por su id
router.get('/:id',(req,res)=>{
  const {id} = req.params;
  const categorieByID = service.getById(id);
  res.json(categorieByID);
});

// Crear categoria (POST)
router.post('/', (req, res) => {
  const { categorieName } = req.body;
  if (!categorieName) return res.status(400).json({ message: 'categorieName es requerido' });
  const newCategory = service.create(req.body);
  res.status(201).json(newCategory);
});

// Actualizar parcialmente categoria (PATCH)
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const updated = service.patch(id, req.body);
  if (!updated) return res.status(404).json({ message: 'Categoría no encontrada' });
  res.json(updated);
});

// Eliminar categoria (DELETE)
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = service.delete(id);
  if (!deleted) return res.status(404).json({ message: 'Categoría no encontrada' });
  res.json({ message: 'Categoría eliminada', category: deleted });
});

//Exportación del router para su uso en otros modulos
module.exports = router;
