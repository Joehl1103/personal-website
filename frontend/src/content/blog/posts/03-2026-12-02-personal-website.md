---
title: Personal website is live
date: 12/01/2026
slug: 03-2026-12-02-personal-website
x_link: https://x.com/JosephLoom30487/status/2128234171008975144?a=VMO2DbbNVC-vkKFNYV0&s=20
substack_link: https://josephloomis.substack.com/p/my-personal-website-is-up?r=359mbd&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true
linkedin_link: https://lnkd.in/p/gwF-YDxb
---

# My personal website is up! 
## A journey into Vanilla JS with web-components

Link: [joseph-loomis.com](http://joseph-loomis.com)

It started as a project for [Full Stack Open's CI/CD course](https://fullstackopen.com/en/part11). It includes a CI/CD pipeline: linting, Vitest and Playwright testing, building, and automatic merging and deployment of any PR that passes. I am always delighted by how effective this is for productivity once initially set up.

Initially I was planning to repurpose an older project and just set up the pipeline. Since I was feeling ambitious, I challenged myself to build my own website while going back to web-dev fundamentals. I had spent a lot of time with React up to that point, but can honestly say that apart from using Node a lot for scripting, I had done very little vanilla js for web-development. I also wanted to keep as few dependencies as possible. I implemented components using [web-components](https://developer.mozilla.org/en-US/docs/Web/API/Web_components), rolled my own router, and went with Webpack for bundling. I also intentionally used almost no AI (at least agents) so that I could challenge myself to read the API documentation. This was also a great opportunity to use only vanilla CSS for styling, though I did use [OpenProps](https://open-props.style/) to build my design-system.

A few more points of technical interest:
* <b>Hosting and deployment</b>: I did not use a hosting service. It is deployed on my own [DigitalOcean](https://www.digitalocean.com/) server using Nginx as the reverse proxy and a bash script for deployment.
* <b>Blogging</b>: I was initially going to build a backend to host my articles. I ended up going with the simpler option of just building a static website that renders markdown articles, parsed using [marked.js](https://marked.js.org/). I have always loved markdown, but learning that you can just treat it as html, including adding styling directly into your text (not that I am recommending that), was a very pleasant surprise.

Not only does this serve as a portfolio piece, but it also serves as a platform for hosting my portfolio and writing about my developer journey. I will be building out those two features in the coming weeks, including comments and individual pages for each portfolio examples.

<b>Full stack</b>:  vitest, playwright
* Front-end: vanilla js, vanilla css, Open Props
* Testing: Vitest, Playwright, Testing-Library with jsdom
* Infra: Nginx, Github Actions
