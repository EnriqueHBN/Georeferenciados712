//Importaciones
const express = require("express");
const { faker } = require('@faker-js/faker');

//Creación de la instancia
const router = express.Router();

const ServiceUsers = require('../Services/serviceUsers');
const service = new ServiceUsers();

//Endpoint para mostrar todas los usuarios
router.get('/',(req,res)=>{
  res.json(service.getAll())
});

//Endpoint para buscar al usuario por su id
router.get('/:id',(req,res)=>{
  const {id} = req.params;
  const userByID = service.getById(id);
  res.json(userByID);
});

// Crear usuario (POST)
router.post('/', (req, res) => {
  const { name, userName, password } = req.body;
  if (!name || !userName) return res.status(400).json({ message: 'name y userName son requeridos' });
  const newUser = service.create({ name, userName, password });
  res.status(201).json(newUser);
});

// Actualizar parcialmente usuario (PATCH)
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const updated = service.patch(id, req.body);
  if (!updated) return res.status(404).json({ message: 'Usuario no encontrado' });
  res.json(updated);
});

// Eliminar usuario (DELETE)
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = service.delete(id);
  if (!deleted) return res.status(404).json({ message: 'Usuario no encontrado' });
  res.json({ message: 'Usuario eliminado', user: deleted });
});

//Exportación del router para su uso en otros modulos
module.exports = router;
