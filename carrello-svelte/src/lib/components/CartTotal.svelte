<script>
	import { cartItems, showTotal } from '#lib/js/store.js';

	$: totale = $cartItems.reduce(
		(acc, item) => acc + (Number(item.qty) || 0) * (Number(item.costo) || 0),
		0
	);
</script>

{#if $showTotal}
	<table id="tabellaTotale">
		<tbody>
			<tr>
				<td colspan="4"><hr /></td>
			</tr>
			<tr>
				<td colspan="3">TOTALE</td>
				<td>{totale}</td>
			</tr>
			<tr>
				<td colspan="5"></td>
			</tr>
		</tbody>
	</table>
{/if}

<style>
	table {
		margin: auto;
		width: 40%;
		border-spacing: 0px 15px;
		text-align: center;
	}

	td {
		font-weight: bolder;
	}
</style>
