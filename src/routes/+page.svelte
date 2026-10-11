<script lang="ts">
	import { COPY, CONTACT, SITE_URL, theme as th, type Lang } from '$lib/content';
	import { getLocale } from '$lib/paraglide/runtime';
	import Seo from '$lib/components/Seo.svelte';
	import StickerNav from '$lib/components/StickerNav.svelte';
	import StickerHero from '$lib/components/StickerHero.svelte';
	import StickerServices from '$lib/components/StickerServices.svelte';
	import StickerWork from '$lib/components/StickerWork.svelte';
	import StickerAbout from '$lib/components/StickerAbout.svelte';
	import StickerProcess from '$lib/components/StickerProcess.svelte';
	import StickerTestimonials from '$lib/components/StickerTestimonials.svelte';
	// import StickerBlog from '$lib/components/StickerBlog.svelte';
	import StickerContact from '$lib/components/StickerContact.svelte';

	const lang = $derived(getLocale() as Lang);
	const t = $derived(COPY[lang]);

	// Structured data so Google can show the business in local results.
	const jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'ProfessionalService',
			name: 'junttila.dev',
			description: t.seo.description,
			url: SITE_URL,
			image: `${SITE_URL}/junttila_dev_embed.png`,
			email: CONTACT.email,
			telephone: CONTACT.phoneClean,
			founder: { '@type': 'Person', name: 'Niko Junttila' },
			address: {
				'@type': 'PostalAddress',
				addressLocality: 'Kokkola',
				addressRegion: 'Keski-Pohjanmaa',
				addressCountry: 'FI'
			},
			areaServed: ['Kokkola', 'Keski-Pohjanmaa', 'Finland'],
			availableLanguage: ['fi', 'sv', 'en'],
			priceRange: '€€'
		})
	);
</script>

<Seo {lang} title={t.seo.title} description={t.seo.description} />

<svelte:head>
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
	<style>
		html {
			scroll-behavior: smooth;
		}
	</style>
</svelte:head>

<main id="site-wrap">
	<div
		style:width="100%"
		style:background={th.bg}
		style:font-family={th.body}
		style:color={th.ink}
		style:position="relative"
	>
		<StickerNav {t} {lang} />
		<StickerHero {t} />
		<StickerServices {t} />
		<StickerWork {t} {lang} />
		<StickerAbout {t} />
		<StickerProcess {t} />
		<StickerTestimonials {t} {lang} />
		<!-- <StickerBlog {t} /> -->
		<StickerContact {t} {lang} />
	</div>
</main>
