<script>
	const GITHUB_ORG = "https://github.com/mochilabs";
	const DESCRIPTION = "시루봇과 그 곁의 도구를 만들어요.";

	const services = [
		{ name: "시루봇 대시보드", host: "dashboard.siru.moe" },
		{ name: "서비스 상태", host: "stats.siru.moe" },
	];

	// mochilabs 조직의 공개 레포 (.github 제외)
	const repos = [
		{ name: "SiruBOT", description: "음악, AI 대화, 서버 관리를 한 번에 하는 디스코드 봇", lang: "TypeScript" },
		{ name: "lavalink_mixer", description: "서버에서 크로스페이드·오토믹스를 하는 Lavalink v4 플러그인", lang: "Kotlin" },
		{ name: "lavalink-stats", description: "Lavalink 노드 모니터링", lang: "JavaScript" },
		{ name: "slyrics", description: "API 키 없이 가사 가져오기", lang: "TypeScript" },
		{ name: "docker-services", description: "서비스 docker-compose 파일 모음", lang: "Shell" },
		{ name: "thumbnailAPI", description: "SoundCloud·YouTube·영상 URL에서 썸네일 추출", lang: "TypeScript", archived: true },
		{ name: "youtube-related-scraper", description: "YouTube 관련 영상 스크레이퍼", lang: "TypeScript", archived: true },
	];
</script>

<svelte:head>
	<title>mochilabs</title>
	<meta name="description" content={DESCRIPTION} />
	<meta property="og:title" content="mochilabs" />
	<meta property="og:description" content={DESCRIPTION} />
	<meta property="og:url" content="https://siru.moe" />
</svelte:head>

<main class="page">
	<header class="intro rise" style="--i: 0">
		<h1 class="name">mochilabs</h1>
		<p class="muted">{DESCRIPTION}</p>
	</header>

	<section class="group" aria-labelledby="services">
		<h2 id="services" class="group-title rise" style="--i: 1">서비스</h2>
		<ul class="panel rise" style="--i: 1">
			{#each services as s, i (s.host)}
				<li class="rise" style="--i: {i + 2}">
					<a class="row" href="https://{s.host}">
						<span class="dot" aria-hidden="true"></span>
						<span class="row-main">
							<span class="row-name">{s.name}</span>
							<span class="row-sub">{s.host}</span>
						</span>
						<span class="chev" aria-hidden="true">→</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<section class="group" aria-labelledby="repos">
		<h2 id="repos" class="group-title rise" style="--i: 4">오픈소스</h2>
		<ul class="panel rise" style="--i: 4">
			{#each repos as r, i (r.name)}
				<li class="rise" style="--i: {i + 5}">
					<a class="row" href="{GITHUB_ORG}/{r.name}">
						<span class="row-main">
							<span class="row-name">{r.name}{#if r.archived}<span class="tag">보관됨</span>{/if}</span>
							<span class="row-sub">{r.description}</span>
						</span>
						<span class="lang">{r.lang}</span>
						<span class="chev" aria-hidden="true">→</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<footer class="foot rise" style="--i: 12">
		<span>© 2026 mochilabs</span>
		<a href={GITHUB_ORG}>GitHub</a>
	</footer>
</main>
