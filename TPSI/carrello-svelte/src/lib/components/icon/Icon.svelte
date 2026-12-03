<script>
	export let name = '';
	export let iconClass = '';
</script>

<span
	class="material-icons icon {name === 'remove_shopping_cart' ? 'icon-remove' : ''} {iconClass}"
	on:click
	role="button"
	tabindex="0"
	on:keydown
>
	{name}
</span>

<style>
	.icon {
		color: black;
		font-size: 2rem;
		user-select: none;
		cursor: pointer;
		display: inline-block;
		vertical-align: middle;
	}

	.icon:hover {
		color: green;
		font-weight: bolder;
	}

	.icon-remove {
		color: red;
	}

	.icon-remove:hover {
		color: red;
		font-weight: bolder;
	}
</style>
