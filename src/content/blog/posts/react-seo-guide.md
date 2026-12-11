---
title: "React SEO: How to Make a React Website Visible to Google and AI Search"
metaTitle: "ArrLink | React SEO: Make Your Site Visible to Google and AI"
description: "React SEO for founders: why client-rendered React sites go unseen by Google and AI search, which rendering fix to choose, and how to test your own site."
keyword: "React SEO"
category: seo
date: 2026-11-21
author: "ArrLink Team"
tags: [React SEO, technical SEO, JavaScript SEO, AI search, Core Web Vitals]
---

**React SEO** comes down to one question: when a search engine or AI crawler requests a page, does the HTML it receives already contain your content? A React app that builds every page in the browser sends an almost empty HTML file and relies on the crawler to run JavaScript. Google can do that, with a delay, but the major AI crawlers behind ChatGPT and Claude currently don't. The fix is to deliver real HTML for every public page through server-side rendering, static generation or prerendering, then get the basics right: unique URLs, per-page metadata, a sitemap, structured data and fast loading.

This guide is for founders, CTOs and marketing leads who run a React website or web app and want to know whether search engines can actually see it, which fix fits, and how to check the result yourself.

## Why React sites have SEO problems in the first place

A standard React app built with a tool like Vite or Create React App is a *single-page application* (SPA). The server sends one small HTML file containing an empty container and a JavaScript bundle. The browser downloads the bundle, runs it, and only then draws the page.

For a visitor on a fast laptop, that happens in a moment. For a crawler, it changes everything:

- **The first response has no content.** Headings, paragraphs, links and product details don't exist until JavaScript runs.
- **Rendering is a separate, later step.** Google's [JavaScript SEO documentation](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) describes how pages wait in a rendering queue before Google runs their JavaScript. That wait can be a few seconds or longer, and Google can only index what appears in the rendered HTML.
- **Not every crawler renders.** Google's own guidance notes that server-side rendering or prerendering is still a good idea because it makes sites faster and because not all bots can run JavaScript.

None of this means React is bad for SEO. React is a way to build interfaces; what matters is *where* the HTML gets produced.

## AI search has raised the stakes

Until recently, many teams accepted the delay because Google would eventually render their pages. AI search changes that calculation.

A crawl-log analysis by Vercel and MERJ, [The rise of the AI crawler](https://vercel.com/blog/the-rise-of-the-ai-crawler), found that none of the major AI crawlers it tested, including OpenAI's GPTBot and Anthropic's ClaudeBot, rendered JavaScript. They download JavaScript files but don't execute them. Google's crawler, which also serves Gemini, does render.

In practice, a client-rendered React site can be indexed by Google yet be close to invisible to ChatGPT, Claude and other AI assistants that buyers increasingly use to research vendors. If your content only exists after JavaScript runs, those tools may see an empty page.

## Choose the right rendering approach

There are four common ways to make a React site's HTML available up front. The right one depends on how often your content changes and how much of the site is public.

| Approach | How it works | Best for | Trade-offs |
| --- | --- | --- | --- |
| Static generation (SSG) | Pages are built to HTML at deploy time | Marketing sites, blogs, docs, landing pages | Content updates need a rebuild or incremental regeneration |
| Prerendering an existing SPA | A build step renders each public route to HTML, then React takes over in the browser | Existing React/Vite apps that need SEO without a rewrite | Best when the set of public URLs is known at build time |
| Server-side rendering (SSR) | The server renders HTML on every request | Large catalogs, listings, frequently changing or personalized pages | Needs a running server; more moving parts to operate |
| Client-side rendering only | The browser builds every page | Logged-in dashboards and internal tools | Fine where search visibility doesn't matter |

### What we recommend in practice

- **Starting a new marketing site or product site?** Use a framework with static generation and server rendering built in, such as Next.js, and render public pages on the server or at build time.
- **Already have a client-rendered React app?** You usually don't need a rewrite. Prerender the public routes at build time and keep the logged-in app client-side.
- **Avoid dynamic rendering as a long-term plan.** Serving a separate rendered version only to bots is a pattern Google now calls a [workaround rather than a long-term solution](https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering), recommending server-side rendering, static rendering or hydration instead.

The ArrLink website you're reading is an example of the second option. It is a React and Vite application, and at build time every public route, including this article, is rendered to static HTML with its own title, description, canonical URL and structured data. The sitemap is generated in the same build step. Visitors still get a fast React experience, and crawlers get complete HTML on the first request.

## The React SEO checklist

Once rendering is solved, the remaining work is the same technical SEO every site needs, with a few React-specific traps.

### 1. One real URL per page

Every page you want indexed needs its own crawlable URL, such as `/services/seo-services`, not a hash route like `/#/services` or a state change that never updates the address bar. Use your router's standard path-based routes.

### 2. Real links between pages

Navigation should use real anchor tags with an `href`. Elements that change the page only through a click handler give crawlers nothing to follow. Most React routers render proper links when you use their link component.

### 3. Unique titles and descriptions on every page

A common SPA mistake is one title and description for the entire site. Each route needs its own title, meta description and canonical URL, and they must be present in the HTML that crawlers receive, not added later by JavaScript. Social sharing tags (Open Graph and Twitter cards) follow the same rule.

### 4. Correct status codes

A missing page should return a real 404 status, not a 200 response that displays a "not found" message. Google treats pages with non-200 status codes differently, and "soft 404s" waste crawl attention on pages that shouldn't be indexed.

### 5. An XML sitemap and a sensible robots.txt

React has no built-in sitemap. Generate one at build time from your list of routes and blog posts, submit it in Google Search Console, and make sure robots.txt doesn't block the JavaScript and CSS files Google needs to render your pages.

### 6. Structured data

JSON-LD structured data tells search engines what a page represents: your organization, a service, an article, a product. Render it into the page's HTML and validate it with Google's [Rich Results Test](https://search.google.com/test/rich-results). Rich result eligibility depends on the type and on Google's current policies, so treat structured data as a way to be understood, not a guaranteed visual upgrade.

### 7. Core Web Vitals

Large JavaScript bundles hurt loading speed and responsiveness, which affect both rankings and conversions. Google's [Web Vitals guidance](https://web.dev/articles/vitals) defines "good" as:

| Metric | Measures | Good |
| --- | --- | --- |
| Largest Contentful Paint (LCP) | Loading | 2.5 seconds or less |
| Interaction to Next Paint (INP) | Responsiveness | 200 milliseconds or less |
| Cumulative Layout Shift (CLS) | Visual stability | 0.1 or less |

Each target applies at the 75th percentile of real page visits. For React sites, the usual wins are splitting code by route, loading images and video at the right size, giving media fixed dimensions so the layout doesn't jump, and keeping heavy scripts off the critical path.

## How to test whether your React site is visible

You don't need to read code to get a first answer. Four checks take about ten minutes:

1. **View the page source.** In your browser, right-click the page and choose "View page source" (not "Inspect"). If you can't find your headline and main text in that file, crawlers that don't run JavaScript can't either.
2. **Use URL Inspection in Google Search Console.** Inspect a key URL and view the crawled page. It shows the HTML Google rendered and whether the page is indexed.
3. **Run the Rich Results Test.** It shows the rendered HTML and any structured data Google detects.
4. **Check Core Web Vitals.** The Core Web Vitals report in Search Console and PageSpeed Insights show field data from real users, when your site has enough traffic.

If the page source is nearly empty, rendering is your first fix. If the HTML is complete but pages still don't perform, the problem is more likely content, internal linking or authority, and the work shifts from engineering toward content strategy.

## When to bring in help

Some React SEO fixes are a few lines of configuration. Others, such as adding prerendering to an existing app, migrating to server rendering, or untangling a site that lost traffic after a redesign, touch the build pipeline and the application itself. That work is easier when the people diagnosing the problem can also ship the fix.

That's how we approach [SEO services](/services/seo-services) at ArrLink: as engineers who audit the site, prioritize by impact, and implement the changes in your codebase or alongside your developers. If the problem turns out to be the application itself, our [custom software development](/services/custom-software-development) team can rebuild the affected parts. And if you're still evaluating outside teams, our guide on [how to choose a software development partner](/blog/how-to-choose-software-development-partner) covers the questions to ask.

## Frequently asked questions

### Is React bad for SEO?

No. React is a library for building interfaces, and many well-ranked sites use it. Problems appear when pages are rendered only in the browser, so the HTML crawlers receive is empty. Server-side rendering, static generation or prerendering solves that.

### Does Google index client-side rendered React apps?

Google can render JavaScript and index client-rendered pages, but rendering happens in a later step that can be delayed, and only content in the rendered HTML gets indexed. Delivering complete HTML up front removes that uncertainty and helps other crawlers too.

### Can ChatGPT and other AI tools read my React website?

If your content only appears after JavaScript runs, probably not. Vercel's crawl study found that major AI crawlers, including GPTBot and ClaudeBot, did not execute JavaScript. Serving real HTML for public pages makes your content available to them.

### Do I need to rebuild my React app in Next.js for SEO?

Usually not. If your public pages are known at build time, prerendering them from your existing React app is often enough. A move to a framework with server rendering makes sense for large or fast-changing catalogs, or when you're rebuilding anyway.

### How long does it take to see SEO results after fixing rendering?

Search engines need to recrawl and reprocess your pages first, which can take days to weeks depending on the site. Ranking improvements also depend on content, competition and links, so measure progress in Search Console over several months rather than expecting an immediate jump.
