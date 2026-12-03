<script>
	import CartHeader from './CartHeader.svelte';
	import CartInputRow from './CartInputRow.svelte';
	import CartItemRow from './CartItemRow.svelte';
	import CartTotal from './CartTotal.svelte';
	import { cartItems } from '#lib/js/store.js';
</script>

<table id="carrello">
	<thead>
		<CartHeader />
	</thead>
	<tbody>
		<CartInputRow />
		{#each $cartItems as item (item.id)}
			<CartItemRow {item} />
		{/each}
	</tbody>
</table>

<CartTotal />

<style>
	table {
		margin: auto;
		width: 40%;
		border-spacing: 0px 15px;
		text-align: center;
	}
</style>
