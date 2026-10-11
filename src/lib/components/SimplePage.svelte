<script lang="ts">
	import type { Snippet } from 'svelte';
	import { localePrefix, theme as th, type Copy, type Lang } from '$lib/content';
	import LangSwitch from './LangSwitch.svelte';

	let { t, lang, children }: { t: Copy; lang: Lang; children: Snippet } = $props();
	const home = $derived(localePrefix(lang) || '/');
	const prefix = $derived(localePrefix(lang));
</script>

<main
	style:min-height="100vh"
	style:background={th.bg}
	style:color={th.ink}
	style:font-family={th.body}
>
	<header class="jd-simple-header">
		<a href={home} class="jd-link" style:display="flex" style:align-items="center">
			<img
				src="/junttila_dev.webp"
				alt="junttila.dev"
				width="300"
				height="250"
				style:height="56px"
				style:width="auto"
				style:display="block"
			/>
		</a>
		<div style:flex="1"></div>
		<LangSwitch {lang} />
		<a
			href="{home === '/' ? '' : home}/#contact"
			class="jd-btn jd-simple-cta"
			style:background={th.ink}
			style:color={th.paper}
			style:border="2px solid {th.ink}"
			style:border-radius="99px"
			style:padding="10px 18px"
			style:font-weight="700"
			style:font-size="13px"
			style:box-shadow="3px 3px 0 {th.sun}"
			style:text-decoration="none"
		>
			{t.nav.contact} →
		</a>
	</header>

	<article class="jd-simple-body">
		{@render children()}
	</article>

	<footer class="jd-simple-footer" style:border-top="2px solid {th.ink}" style:color={th.inkSoft}>
		<span>{t.footer}</span>
		<a href="{prefix}/tietosuoja" style:color={th.ink}>{t.footerLinks.privacy}</a>
		<a href="{prefix}/nettisivut-kokkola" style:color={th.ink}>{t.footerLinks.local}</a>
	</footer>
</main>

<style>
	.jd-simple-header {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 20px 56px;
	}
	.jd-simple-body {
		max-width: 820px;
		margin: 0 auto;
		padding: 30px 56px 60px;
	}
	.jd-simple-footer {
		max-width: 820px;
		margin: 0 auto;
		padding: 20px 56px 40px;
		display: flex;
		gap: 18px;
		flex-wrap: wrap;
		font-size: 13px;
		font-weight: 600;
	}
	@media (max-width: 640px) {
		.jd-simple-header {
			padding: 14px 18px;
			flex-wrap: wrap;
		}
		.jd-simple-cta {
			display: none;
		}
		.jd-simple-body,
		.jd-simple-footer {
			padding-left: 18px;
			padding-right: 18px;
		}
	}
</style>
