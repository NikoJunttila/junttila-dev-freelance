<script lang="ts">
	import { COPY, theme as th, type Lang } from '$lib/content';
	import { getLocale } from '$lib/paraglide/runtime';
	import Seo from '$lib/components/Seo.svelte';
	import SimplePage from '$lib/components/SimplePage.svelte';

	const lang = $derived(getLocale() as Lang);
	const t = $derived(COPY[lang]);
	const p = $derived(t.privacy);
</script>

<Seo {lang} title={p.seoTitle} description={p.sections[1].p[0]} />

<SimplePage {t} {lang}>
	<h1
		style:font-family={th.display}
		style:font-weight="400"
		style:font-size="clamp(36px, 6vw, 60px)"
		style:line-height="1"
		style:margin="0"
	>
		{p.title}
	</h1>
	<p style:color={th.inkSoft} style:font-size="14px" style:margin-top="10px">{p.updated}</p>

	{#each p.sections as s (s.h)}
		<section style:margin-top="32px">
			<h2 style:font-family={th.display} style:font-weight="400" style:font-size="26px" style:margin="0">
				{s.h}
			</h2>
			{#each s.p as para (para)}
				<p style:font-size="16px" style:line-height="1.6" style:color={th.inkSoft} style:margin="10px 0 0">
					{para}
				</p>
			{/each}
		</section>
	{/each}
</SimplePage>
