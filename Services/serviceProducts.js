const { faker } = require('@faker-js/faker');

class ServiceProducts {
  constructor(categories = [], brands = [], initialCount = 15) {
    this.products = [];
    this.categories = Array.isArray(categories) ? categories : [];
    this.brands = Array.isArray(brands) ? brands : [];
    this.generate(initialCount);
  }

  generate(limit = 15) {
    for (let index = 0; index < limit; index++) {
      const categoryRandom = this.categories.length ? faker.helpers.arrayElement(this.categories) : { id: faker.number.int({ max: 15, min: 1 }) };
      const brandRandom = this.brands.length ? faker.helpers.arrayElement(this.brands) : { id: faker.number.int({ max: 15, min: 1 }) };
      this.products.push({
        id: index + 1,
        image: faker.image.url(),
        productName: faker.commerce.productName(),
        description: faker.commerce.productDescription(),
        price: parseFloat(faker.commerce.price({ dec: 2 })),
        stock: faker.number.int({ min: 20, max: 700 }),
        categoriesID: categoryRandom.id,
        brandsID: brandRandom.id,
      });
    }
  }

  // Return a shallow copy to avoid external mutation
  getAll() {
    return this.products.map(p => ({ ...p }));
  }

  getById(id) {
    const pid = parseInt(id);
    return this.products.find(item => item.id === pid) || null;
  }

  create(data) {
    const maxId = this.products.length ? Math.max(...this.products.map(p => p.id)) : 0;
    const newId = maxId + 1;
    const newProduct = {
      id: newId,
      image: data.image || '',
      productName: data.productName || '',
      description: data.description || '',
      price: data.price != null ? parseFloat(data.price) : 0,
      stock: data.stock != null ? parseInt(data.stock) : 0,
      categoriesID: data.categoriesID != null ? parseInt(data.categoriesID) : null,
      brandsID: data.brandsID != null ? parseInt(data.brandsID) : null,
    };
    this.products.push(newProduct);
    return { ...newProduct };
  }

  update(id, changes) {
    const pid = parseInt(id);
    const index = this.products.findIndex(item => item.id === pid);
    if (index === -1) return null;
    const product = this.products[index];
    const updated = {
      ...product,
      ...changes,
    };
    // Normalize numeric fields if present
    if (updated.price !== undefined) updated.price = parseFloat(updated.price);
    if (updated.stock !== undefined) updated.stock = parseInt(updated.stock);
    if (updated.categoriesID !== undefined) updated.categoriesID = updated.categoriesID != null ? parseInt(updated.categoriesID) : null;
    if (updated.brandsID !== undefined) updated.brandsID = updated.brandsID != null ? parseInt(updated.brandsID) : null;
    this.products[index] = updated;
    return { ...updated };
  }

  // Patch is an alias to update (keeps signature)
  patch(id, changes) {
    return this.update(id, changes);
  }

  delete(id) {
    const pid = parseInt(id);
    const index = this.products.findIndex(item => item.id === pid);
    if (index === -1) return null;
    const deleted = this.products.splice(index, 1)[0];
    return { ...deleted };
  }
}

module.exports = ServiceProducts;