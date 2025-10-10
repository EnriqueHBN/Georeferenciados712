const { faker } = require('@faker-js/faker');

class ServiceUsers {
	constructor(initialCount = 10) {
		this.users = [];
		this.generate(initialCount);
	}

	generate(limit = 10) {
		for (let i = 0; i < limit; i++) {
			this.users.push({
				id: i + 1,
				name: faker.person.fullName(),
				userName: faker.internet.email(),
				password: faker.internet.password({ length: 10 }),
			});
		}
	}

	getAll() {
		return this.users.map(u => ({ ...u }));
	}

	getById(id) {
		const uid = parseInt(id);
		return this.users.find(u => u.id === uid) || null;
	}

	create(data) {
		const maxId = this.users.length ? Math.max(...this.users.map(u => u.id)) : 0;
		const newId = maxId + 1;
		const user = {
			id: newId,
			name: data.name || '',
			userName: data.userName || '',
			password: data.password || '',
		};
		this.users.push(user);
		return { ...user };
	}

	update(id, data) {
		const uid = parseInt(id);
		const index = this.users.findIndex(u => u.id === uid);
		if (index === -1) return null;
		const user = this.users[index];
		const updated = {
			...user,
			...data,
		};
		this.users[index] = updated;
		return { ...updated };
	}

	patch(id, data) {
		return this.update(id, data);
	}

	delete(id) {
		const uid = parseInt(id);
		const index = this.users.findIndex(u => u.id === uid);
		if (index === -1) return null;
		const deleted = this.users.splice(index, 1)[0];
		return { ...deleted };
	}
}

module.exports = ServiceUsers;

