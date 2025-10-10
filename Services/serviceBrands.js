const { faker } = require('@faker-js/faker');

class ServiceBrands {
	constructor(initialCount = 10) {
		this.brands = [];
		this.generate(initialCount);
	}

	generate(limit = 10) {
		for (let i = 0; i < limit; i++) {
			this.brands.push({
				id: i + 1,
				brandName: faker.company.name(),
				description: faker.commerce.productDescription(),
				active: faker.datatype.boolean({ probability: 0.5 }),
			});
		}
	}

	getAll() {
		return this.brands.map(b => ({ ...b }));
	}

	getById(id) {
		const bid = parseInt(id);
		return this.brands.find(b => b.id === bid) || null;
	}

	create(data) {
		const maxId = this.brands.length ? Math.max(...this.brands.map(b => b.id)) : 0;
		const newId = maxId + 1;
		const brand = {
			id: newId,
			brandName: data.brandName || '',
			description: data.description || '',
			active: data.active !== undefined ? !!data.active : false,
		};
		this.brands.push(brand);
		return { ...brand };
	}

	update(id, data) {
		const bid = parseInt(id);
		const index = this.brands.findIndex(b => b.id === bid);
		if (index === -1) return null;
		const brand = this.brands[index];
		const updated = {
			...brand,
			...data,
		};
		if (updated.active !== undefined) updated.active = !!updated.active;
		this.brands[index] = updated;
		return { ...updated };
	}

	patch(id, data) {
		return this.update(id, data);
	}

	delete(id) {
		const bid = parseInt(id);
		const index = this.brands.findIndex(b => b.id === bid);
		if (index === -1) return null;
		const deleted = this.brands.splice(index, 1)[0];
		return { ...deleted };
	}
}

module.exports = ServiceBrands;

