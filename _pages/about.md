---
layout: about
title: DMXLab
permalink: /
subtitle:

profile:

selected_papers: false # includes a list of papers marked as "selected={true}"
social: false # includes social icons at the bottom of the page

announcements:
  enabled: true # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 5 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

## Vision

We build systems that let researchers inspect and steer language models as they run. Our work spans efficient local inference, real-time quality monitoring, and safeguards for LLM agents.

## Open Source Projects

<a class="home-release-card" href="https://github.com/ProjectDMX/BigRabbit" aria-label="Explore BigRabbit on GitHub">
  <span class="home-release-card__logo home-release-card__logo--bigrabbit">
    <img
      class="bigrabbit-light"
      src="{{ '/assets/img/bigrabbit-title-light.png' | relative_url }}"
      alt=""
      width="1380"
      height="492"
    >
    <img
      class="bigrabbit-dark"
      src="{{ '/assets/img/bigrabbit-title-dark.png' | relative_url }}"
      alt=""
      width="1380"
      height="492"
    >
  </span>
  <span class="home-release-card__copy">
    <strong>BigRabbit</strong>
    <span>BigRabbit runs mixture-of-experts models locally even when they exceed GPU memory. With SafeServe, a flagged tool call can wait for your approval while other agents keep running.</span>
    <span class="home-release-card__cta">Explore BigRabbit on GitHub</span>
  </span>
</a>

<a class="home-release-card" href="https://github.com/ProjectDMX/DMI" aria-label="Explore DMI on GitHub">
  <span class="home-release-card__logo">
    <img
      src="{{ '/assets/img/dmi-logo.png' | relative_url }}"
      alt="DMI — Deep Model Inspector"
      width="2218"
      height="779"
      loading="lazy"
    >
  </span>
  <span class="home-release-card__copy">
    <strong>Deep Model Inspector</strong>
    <span>DMI streams internal model states to monitoring tools during inference. Researchers can inspect how activations change across layers and tokens in real time.</span>
    <span class="home-release-card__cta">Explore DMI on GitHub</span>
  </span>
</a>
