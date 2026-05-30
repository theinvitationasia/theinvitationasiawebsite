<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import AboutSection from '$lib/components/AboutSection.svelte';
	import WhoThisIsFor from '$lib/components/WhoThisIsFor.svelte';
	import WhoThisIsNotFor from '$lib/components/WhoThisIsNotFor.svelte';
	import StatStrip from '$lib/components/StatStrip.svelte';
	import WhatToExpect from '$lib/components/WhatToExpect.svelte';
	import Partners from '$lib/components/Partners.svelte';
	import ApplicationCTA from '$lib/components/ApplicationCTA.svelte';
</script>

<main>
	<Hero />
	<AboutSection />
	<WhoThisIsFor />
	<WhoThisIsNotFor />
	<StatStrip />
	<WhatToExpect />
	<Partners />
	<ApplicationCTA />
</main>
