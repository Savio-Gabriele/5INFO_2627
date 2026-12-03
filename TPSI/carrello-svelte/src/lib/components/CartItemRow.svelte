<script>
	import Icon from './icon/Icon.svelte';
	import { removeItem, updateQty } from '#lib/js/store.js';

	export let item;

	$: importo = Number(item.qty) * Number(item.costo);

	function handleQtyChange(e) {
		updateQty(item.id, e.target.value);
	}
</script>

<tr class={item.id}>
	<td>{item.prodotto}</td>
	<td>
		<input
			type="number"
			min="1"
			value={item.qty}
			on:input={handleQtyChange}
		/>
	</td>
	<td>{item.costo}</td>
	<td class="importo">{importo}</td>
	<td>
		<Icon name="remove_shopping_cart" on:click={() => removeItem(item.id)} />
	</td>
</tr>

<style>
	td {
		text-align: center;
	}

	.importo {
		font-weight: bolder;
	}

	input[type='number'] {
		width: 80px;
		text-align: center;
	}
</style>
