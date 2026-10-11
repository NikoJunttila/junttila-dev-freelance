<script lang="ts">
	import { COPY, PORTFOLIO, localePrefix, theme as th, type Lang } from '$lib/content';
	import { getLocale } from '$lib/paraglide/runtime';
	import Seo from '$lib/components/Seo.svelte';
	import SimplePage from '$lib/components/SimplePage.svelte';

	const lang = $derived(getLocale() as Lang);
	const t = $derived(COPY[lang]);
	const l = $derived(t.local);
	const home = $derived(localePrefix(lang));
	const clients = PORTFOLIO.filter((p) => ['luxus', 'esan', 'saj'].includes(p.id));
	const prices = $derived([
		...t.services.map((s) => ({ name: s.title, price: s.from ? `${s.from} ${s.price}` : s.price })),
		{ name: t.hourly.title, price: t.hourly.price },
		...t.hostingPlans.map((h) => ({ name: `${t.hostingTitle}: ${h.title}`, price: h.price }))
	]);
</script>

<Seo {lang} title={l.seoTitle} description={l.seoDescription} />

<SimplePage {t} {lang}>
	<span
		style:display="inline-block"
		style:background={th.mint}
		style:border="2px solid {th.ink}"
		style:border-radius="99px"
		style:padding="5px 14px"
		style:font-size="12px"
		style:font-weight="800"
		style:text-transform="uppercase"
		style:letter-spacing="1px"
	>
		{l.kicker}
	</span>
	<h1
		style:font-family={th.display}
		style:font-weight="400"
		style:font-size="clamp(38px, 7vw, 72px)"
		style:line-height="1"
		style:margin="18px 0 0"
		style:letter-spacing="-1px"
	>
		{l.h1}
	</h1>
	<p style:font-size="19px" style:line-height="1.55" style:color={th.inkSoft} style:margin-top="22px">
		{l.lead}
	</p>
	<div style:display="flex" style:gap="12px" style:flex-wrap="wrap" style:margin-top="26px">
		<a
			href="{home}/#contact"
			class="jd-btn"
			style:background={th.coral}
			style:color={th.paper}
			style:border="2.5px solid {th.ink}"
			style:border-radius="99px"
			style:padding="14px 24px"
			style:font-weight="800"
			style:box-shadow="4px 4px 0 {th.ink}"
			style:text-decoration="none">{l.cta} →</a
		>
		<a
			href="{home}/#site-check"
			class="jd-btn"
			style:background={th.paper}
			style:color={th.ink}
			style:border="2.5px solid {th.ink}"
			style:border-radius="99px"
			style:padding="14px 24px"
			style:font-weight="700"
			style:text-decoration="none">{l.ctaSecondary}</a
		>
	</div>

	{#each l.sections as s (s.h)}
		<section style:margin-top="40px">
			<h2 style:font-family={th.display} style:font-weight="400" style:font-size="30px" style:margin="0">
				{s.h}
			</h2>
			{#each s.p as para (para)}
				<p style:font-size="16px" style:line-height="1.6" style:color={th.inkSoft} style:margin="10px 0 0">
					{para}
				</p>
			{/each}
		</section>
	{/each}

	<section style:margin-top="40px">
		<h2 style:font-family={th.display} style:font-weight="400" style:font-size="30px" style:margin="0">
			{l.pricesH}
		</h2>
		<div
			style:margin-top="14px"
			style:background={th.paper}
			style:border="2.5px solid {th.ink}"
			style:border-radius="18px"
			style:box-shadow="5px 5px 0 {th.ink}"
			style:overflow="hidden"
		>
			{#each prices as row, i (row.name)}
				<div
					style:display="flex"
					style:justify-content="space-between"
					style:gap="16px"
					style:padding="12px 18px"
					style:border-top={i === 0 ? 'none' : `1.5px dashed ${th.ink}33`}
					style:font-size="15px"
				>
					<span style:font-weight="600">{row.name}</span>
					<span style:font-weight="800" style:color={th.coral} style:white-space="nowrap">{row.price}</span>
				</div>
			{/each}
		</div>
		<p style:font-size="13px" style:color={th.inkSoft} style:margin-top="10px">{t.vatNote}</p>
	</section>

	<section style:margin-top="40px">
		<h2 style:font-family={th.display} style:font-weight="400" style:font-size="30px" style:margin="0">
			{t.testimonialsH}
		</h2>
		{#each t.testimonials as tt (tt.who)}
			{@const c = clients.find((x) => x.id === tt.portfolioId)}
			<blockquote
				style:margin="16px 0 0"
				style:padding="14px 18px"
				style:background={th.bgAlt}
				style:border-left="4px solid {th.coral}"
				style:border-radius="10px"
			>
				<p style:margin="0" style:font-size="16px" style:line-height="1.5">“{tt.q}”</p>
				<footer style:margin-top="6px" style:font-size="13px" style:color={th.inkSoft} style:font-weight="700">
					{tt.who}, {tt.sub}
					{#if c}
						· <a href={c.href} target="_blank" rel="noopener" style:color={th.ink}>{c.url}</a>
					{/if}
				</footer>
			</blockquote>
		{/each}
	</section>
</SimplePage>
