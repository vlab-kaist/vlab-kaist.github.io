<script lang="ts">
	import Seo from '$components/Seo.svelte';
	import PageHead from '$components/PageHead.svelte';
	import Picture from '$components/Picture.svelte';

	let { data } = $props();
	const d = $derived(data.dict);

	import type { ProjectGroup } from '$i18n/types';

	// Page order of the sections. Each one lists its own projects in dictionary
	// order, with the featured project (if any) lifted out to the top.
	const GROUPS: ProjectGroup[] = ['game', 'competition', 'other'];

	const sections = $derived(
		GROUPS.map((group) => {
			const items = d.projects.items.filter((p) => p.group === group);
			return {
				group,
				...d.projects.groups[group],
				featured: items.find((p) => p.featured),
				rest: items.filter((p) => !p.featured)
			};
		}).filter((s) => s.featured || s.rest.length)
	);
</script>

<Seo
	dict={d}
	locale={data.locale}
	path="/projects/"
	title="{d.projects.heading} · Vlab"
	description={d.projects.lead}
/>

<div class="container page">
	<PageHead eyebrow={d.nav.projects} title={d.projects.heading} lead={d.projects.lead} />

	{#each sections as section (section.group)}
		<section class="group" aria-labelledby="group-{section.group}">
			<header class="group-head reveal">
				<h2 id="group-{section.group}">{section.heading}</h2>
				{#if section.lead}
					<p class="group-lead">{section.lead}</p>
				{/if}
			</header>

			{#if section.featured}
				{@const featured = section.featured}
				<!-- The only element on the site that carries the full brand gradient as a
				     device: one project is the reason the club is known, and it gets the
				     one gradient edge. -->
				<article class="featured glass reveal" class:has-media={featured.image}>
					<div class="featured-copy">
						<ul class="tags">
							{#each featured.tags as tag (tag)}
								<li>{tag}</li>
							{/each}
						</ul>
						<h3 translate="no">{featured.name}</h3>
						<p class="featured-tagline">{featured.tagline}</p>
						<p class="featured-text">{featured.body}</p>
					</div>
					<!-- The featured card is wide and its copy is short, so without a
					     picture the right half sat empty. The match it won is the picture. -->
					{#if featured.image}
						<figure class="featured-media">
							<Picture
								name={featured.image}
								alt={featured.imageAlt ?? ''}
								sizes="(max-width: 900px) 88vw, 440px"
								ratio={16 / 10}
							/>
						</figure>
					{/if}
				</article>
			{/if}

			{#if section.rest.length}
				<ul class="cards">
					{#each section.rest as project (project.id)}
						<li class="reveal">
							<article class="card glass">
								<h3 translate="no">{project.name}</h3>
								<p class="card-tagline">{project.tagline}</p>
								<p class="card-text">{project.body}</p>
								<ul class="tags tags-sm">
									{#each project.tags as tag (tag)}
										<li>{tag}</li>
									{/each}
								</ul>
							</article>
						</li>
					{/each}
				</ul>
			{/if}
		</section>
	{/each}
</div>

<style>
	.group + .group {
		margin-top: var(--space-7);
	}

	.group-head {
		margin-bottom: var(--space-5);
	}

	.group-head h2 {
		font-size: 1.35rem;
		font-weight: 600;
	}

	.group-lead {
		margin-top: var(--space-2);
		font-size: 0.95rem;
		color: var(--text-muted);
		max-width: 60ch;
	}

	.featured {
		position: relative;
		/* Surface, border, blur and hover come from `.glass` in base.css; the
		   gradient top edge below is the only thing this rule still owns. */
		border-radius: var(--radius-lg);
		padding: clamp(1.5rem, 4vw, 2.25rem);
		margin-bottom: var(--space-5);
		overflow: hidden;
	}

	.featured.has-media {
		display: grid;
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
		gap: clamp(1.5rem, 4vw, 2.5rem);
		align-items: center;
	}

	.featured-media :global(picture) {
		border-radius: var(--radius-photo);
		border: 1px solid var(--border);
		overflow: hidden;
	}

	.featured h3 {
		font-size: 1.5rem;
	}

	.featured-tagline {
		font-weight: 500;
		color: var(--text);
		margin-top: var(--space-2);
		margin-bottom: var(--space-3);
	}

	.featured-text {
		font-size: 0.96rem;
		color: var(--text-muted);
		max-width: 70ch;
	}

	.cards {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
		gap: var(--space-5);
	}

	.card {
		height: 100%;
		display: flex;
		flex-direction: column;
		/* Surface, border, blur and hover: `.glass` in base.css. */
		border-radius: var(--radius-photo);
		padding: var(--space-5);
	}

	.card h3 {
		font-size: 1.1rem;
		font-weight: 600;
	}

	.card-tagline {
		font-size: var(--text-sm);
		font-weight: 500;
		color: var(--text);
		margin-top: var(--space-1);
		margin-bottom: var(--space-3);
	}

	.card-text {
		font-size: 0.88rem;
		color: var(--text-muted);
		margin-bottom: var(--space-4);
	}

	/* Pushed to the bottom so every card's tags line up regardless of how long
	   its description runs. */
	.card :global(.tags) {
		margin-top: auto;
	}

	@media (max-width: 900px) {
		.featured.has-media {
			grid-template-columns: 1fr;
		}
	}
</style>
