const { faker } = require('@faker-js/faker');

class ServiceCategories {
	constructor(initialCount = 10) {
		this.categories = [];
		this.generate(initialCount);
	}

	generate(limit = 10) {
		for (let i = 0; i < limit; i++) {
			this.categories.push({
				id: i + 1,
				categorieName: faker.commerce.department(),
				description: faker.commerce.productAdjective(),
				active: faker.datatype.boolean({ probability: 0.5 }),
			});
		}
	}

	getAll() {
		return this.categories.map(c => ({ ...c }));
	}

	getById(id) {
		const cid = parseInt(id);
		return this.categories.find(c => c.id === cid) || null;
	}

	create(data) {
		const maxId = this.categories.length ? Math.max(...this.categories.map(c => c.id)) : 0;
		const newId = maxId + 1;
		const category = {
			id: newId,
			categorieName: data.categorieName || '',
			description: data.description || '',
			active: data.active !== undefined ? !!data.active : false,
		};
		this.categories.push(category);
		return { ...category };
	}

	update(id, data) {
		const cid = parseInt(id);
		const index = this.categories.findIndex(c => c.id === cid);
		if (index === -1) return null;
		const category = this.categories[index];
		const updated = {
			...category,
			...data,
		};
		if (updated.active !== undefined) updated.active = !!updated.active;
		this.categories[index] = updated;
		return { ...updated };
	}

	patch(id, data) {
		return this.update(id, data);
	}

	delete(id) {
		const cid = parseInt(id);
		const index = this.categories.findIndex(c => c.id === cid);
		if (index === -1) return null;
		const deleted = this.categories.splice(index, 1)[0];
		return { ...deleted };
	}
}

module.exports = ServiceCategories;

