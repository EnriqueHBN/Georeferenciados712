const express = require("express");
const router = express.Router();
const ServiceProducts = require('../Services/serviceProducts');
const ServiceCategories = require('../Services/serviceCategories');
const ServiceBrands = require('../Services/serviceBrands');

const categoriesService = new ServiceCategories();
const brandsService = new ServiceBrands();
const service = new ServiceProducts(categoriesService.getAll(), brandsService.getAll());

//Endpoint para mostrar todas los productos
router.get('/',(req,res)=>{
  res.json(service.getAll());
});

//Endpoint para buscar al producto por su id
router.get('/:id',(req,res)=>{
  const {id} = req.params;
  const productById = service.getById(id);
  res.json(productById);
});

// Endpoint para crear un producto (CREATE)
router.post('/', (req, res) => {
  const { image, productName, description, price, stock, categoriesID, brandsID } = req.body;
  if (!productName || price == null) {
    return res.status(400).json({ message: 'productName y price son requeridos' });
  }
  const newProduct = service.create({ image, productName, description, price, stock, categoriesID, brandsID });
  res.status(201).json(newProduct);
});

// Endpoint para actualizar un producto por id (UPDATE)
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const product = service.getById(id);
  if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
  const { image, productName, description, price, stock, categoriesID, brandsID } = req.body;
  // Actualizar solo campos presentes
  const updated = service.update(id, req.body);
  res.json(updated);
});

// Actualizar parcialmente un producto (PATCH)
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const patched = service.patch(id, req.body);
  if (!patched) return res.status(404).json({ message: 'Producto no encontrado' });
  res.json(patched);
});

// Endpoint para eliminar un producto por id (DELETE)
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = service.delete(id);
  if (!deleted) return res.status(404).json({ message: 'Producto no encontrado' });
  res.json({ message: 'Producto eliminado', product: deleted });
});

//Endpoint para buscar al producto por el id de categoria
router.get('/categories/:idCategorie',(req,res)=>{
  const {idCategorie} = req.params;
  const productByCategorie = service.getAll().filter(u=>u.categoriesID===parseInt(idCategorie));
  res.json(productByCategorie);
});

//Endpoint para buscar al producto por el id de marca
router.get('/brands/:idBrand',(req,res)=>{
  const {idBrand} = req.params;
  const productByBrand = service.getAll().filter(u=>u.brandsID===parseInt(idBrand));
  res.json(productByBrand);
});

//Exportación del router para su uso en otros modulos
module.exports = router;


/*        =========================IGNORAR=================

router.get("/",(req,res)=>{
  const {size} = req.query;
  if (size) {
    var limit = parseInt(size);
  } else {
    limit = 10;
  }
  for(let index=0; index<limit;index++){
    const categoryRandom = faker.helpers.arrayElement(categories);
    const brandRandom = faker.helpers.arrayElement(brands);
    products.push({
      id: index+1,
      image: faker.image.url(),
      productName : faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: parseFloat(faker.commerce.price({dec:2})),
      stock: faker.number.int({min:20, max:700}),
      categoriesID: categoryRandom.id,
      brandsID: brandRandom.id
    })
  }
  res.json(products);
} );

router.get("/", (req,res)=>{
  const products = [];
  const {size} = req.query;
  const limit = parseInt(size) || 10;
  for(let index=0; index<limit; index++){
    products.push({
      name: faker.commerce.productName(),
      price: parseInt(faker.commerce.price(),10),
      image: faker.image.imageUrl()
    });
  }
  res.json(products)
});

router.get("/:id",(req,res)=>{
  const {id} = req.params;
  res.json({
    id,
    name:"Sabritas",
    price:30
  });
});*/


