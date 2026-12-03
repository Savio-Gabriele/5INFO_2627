import { writable } from 'svelte/store';

// Store degli articoli nel carrello
export const cartItems = writable([]);

// Store per la visibilità della tabella del totale
export const showTotal = writable(false);

// Azioni del carrello
export function addItem(prodotto, qty, costo) {
	if (!prodotto || !qty || !costo) {
		alert('Compilare tutti i campi');
		return false;
	}

	const parsedQty = Number(qty);
	const parsedCosto = Number(costo);

	if (isNaN(parsedQty) || parsedQty <= 0 || isNaN(parsedCosto) || parsedCosto <= 0) {
		alert('Quantità e costo devono essere numeri positivi');
		return false;
	}

	const newItem = {
		id: Date.now() + Math.random().toString(36).substring(2, 9),
		prodotto: prodotto.trim(),
		qty: parsedQty,
		costo: parsedCosto
	};

	cartItems.update((items) => [...items, newItem]);
	return true;
}

export function removeItem(id) {
	cartItems.update((items) => items.filter((item) => item.id !== id));
}

export function updateQty(id, newQty) {
	const parsed = Number(newQty);
	if (isNaN(parsed) || parsed < 1) return;

	cartItems.update((items) =>
		items.map((item) => (item.id === id ? { ...item, qty: parsed } : item))
	);
}

export function toggleTotal() {
	let currentItems = [];
	cartItems.subscribe((v) => (currentItems = v))();

	if (currentItems.length === 0) {
		alert('Per utilizzare la funzione somma è necessario compilare tutti i campi.');
		return;
	}

	showTotal.update((prev) => !prev);
}

export function mostraTotale() {
	let currentItems = [];
	cartItems.subscribe((v) => (currentItems = v))();

	if (currentItems.length === 0) {
		alert('Per utilizzare la funzione somma è necessario compilare tutti i campi.');
		return;
	}

	showTotal.set(true);
}
