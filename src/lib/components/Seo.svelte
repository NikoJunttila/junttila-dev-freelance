<script lang="ts">
	import { page } from '$app/state';
	import { LANGS, OG_LOCALE, SITE_URL, localePrefix, type Lang } from '$lib/content';

	let {
		lang,
		title,
		description,
		type = 'website',
		noindex = false
	}: {
		lang: Lang;
		title: string;
		description: string;
		type?: string;
		noindex?: boolean;
	} = $props();

	// Path without the locale prefix, e.g. "/en/tietosuoja" -> "/tietosuoja"
	const basePath = $derived(page.url.pathname.replace(/^\/(en|sv)(?=\/|$)/, '') || '/');
	const href = (l: Lang) => {
		const p = localePrefix(l) + (basePath === '/' ? '' : basePath);
		return SITE_URL + (p || '/');
	};
	const canonical = $derived(href(lang));
	const ogImage = `${SITE_URL}/junttila_dev_embed.png`;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{:else}
		{#each LANGS as l (l)}
			<link rel="alternate" hreflang={l} href={href(l)} />
		{/each}
		<link rel="alternate" hreflang="x-default" href={href('fi')} />
	{/if}

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content="junttila.dev" />
	<meta property="og:locale" content={OG_LOCALE[lang]} />
	<meta property="og:url" content={canonical} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />
</svelte:head>
