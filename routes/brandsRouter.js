//Importaciones
const express = require("express");
const { faker } = require('@faker-js/faker');

//Creación de la instancia
const router = express.Router();

const ServiceBrands = require('../Services/serviceBrands');
const service = new ServiceBrands();

//Endpoint para mostrar todas las marcas
router.get('/',(req,res)=>{
  res.json(service.getAll())
});

//Endpoint para buscar la marca por su id
router.get('/:id',(req,res)=>{
  const {id} = req.params;
  const brandById = service.getById(id);
  res.json(brandById);
});

// Crear marca (POST)
router.post('/', (req, res) => {
  const { brandName } = req.body;
  if (!brandName) return res.status(400).json({ message: 'brandName es requerido' });
  const newBrand = service.create(req.body);
  res.status(201).json(newBrand);
});

// Actualizar parcialmente marca (PATCH)
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const updated = service.patch(id, req.body);
  if (!updated) return res.status(404).json({ message: 'Marca no encontrada' });
  res.json(updated);
});

// Eliminar marca (DELETE)
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = service.delete(id);
  if (!deleted) return res.status(404).json({ message: 'Marca no encontrada' });
  res.json({ message: 'Marca eliminada', brand: deleted });
});

//Exportación del router para su uso en otros modulos
module.exports = router;
