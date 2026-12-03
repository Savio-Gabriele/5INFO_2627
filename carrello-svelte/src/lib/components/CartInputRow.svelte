<script>
	import Icon from './icon/Icon.svelte';
	import { addItem, mostraTotale } from '#lib/js/store.js';

	let prodotto = '';
	let qty = '';
	let costo = '';

	function handleAggiungi() {
		const success = addItem(prodotto, qty, costo);
		if (success) {
			prodotto = '';
			qty = '';
			costo = '';
		}
	}

	function handleKeyDown(e) {
		if (e.key === 'Enter') {
			handleAggiungi();
		}
	}
</script>

<tr>
	<td>
		<input
			id="prodotto"
			type="text"
			size="30"
			bind:value={prodotto}
			on:keydown={handleKeyDown}
		/>
	</td>
	<td>
		<input
			id="qty"
			type="number"
			min="1"
			bind:value={qty}
			on:keydown={handleKeyDown}
		/>
	</td>
	<td>
		<input
			id="costo"
			type="number"
			min="1"
			bind:value={costo}
			on:keydown={handleKeyDown}
		/>
	</td>
	<td>
		<Icon name="add" on:click={handleAggiungi} />
	</td>
	<td>
		<Icon name="functions" on:click={mostraTotale} />
	</td>
</tr>

<style>
	td {
		text-align: center;
	}
</style>
