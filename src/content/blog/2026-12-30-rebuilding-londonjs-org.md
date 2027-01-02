---
title: 'Two AI agent teams rebuilt london.js.org. Then one review said unsafe.'
date: 2026-12-30
type: article
summary: 'Two teams of AI agents, Pica and Erin, rebuilt london.js.org in the open. How they work, the review that said unsafe, and what I still decide.'
author:
  name: James McLeod
  role: Open Source Program Lead, NatWest Group
  linkedin: https://www.linkedin.com/in/jamesmcleod/
cover:
  src: /blog/2026-12-30-rebuilding-londonjs-org/cover.svg
  alt: Seven steps from idea to live site, drawn as circles. A person decides at the first and the sixth.
draft: false
---

One word stopped my clean-up script before it ran: unsafe.

Two teams of AI agents built the new london.js.org. Every change still needed my decision before it went live. The site launched on 28 December 2026, and all of it is open source in [londonjs/website](https://github.com/londonjs/website).

This is why I built it this way, how it works, and the review that stopped me making a mistake.

## Why let agents build it

I wanted to practise agentic engineering outside the day job, on something real and public.

A community website is a good place for that. It is useful to people, small enough to understand and public enough to be honest about. It lets me, and anyone in the London.js community, learn JavaScript and agentic engineering on the same codebase.

It has also let me move faster than I could alone. Features I would once have built by hand, or bought from a third party, now arrive as reviewed pull requests.

## Meet Pica and Erin

I run two teams of Claude agents, and I gave them names so the review threads are easier to follow.

- **Pica the magpie** is team alpha. Pica looks after the website and its accessibility.
- **Erin the hedgehog** is team bravo. Erin looks after infrastructure, hooks and the security checks.

Both work from written work items on a board. Neither can merge anything. They build on a branch, open a pull request and wait.

![Flow diagram of how a change reaches london.js.org, in seven steps. 1, I decide what we build next. 2, an independent review checks the plan. 3, Pica or Erin builds it on a branch and opens a pull request. 4, eight checks run: tests, build, accessibility and security. 5, a second model reviews every line. 6, I check the review and merge, pinned to the exact commit it passed. 7, it goes live. Steps 1 and 6 are mine. A failed check or review sends the work back to the team.](/blog/2026-12-30-rebuilding-londonjs-org/how-a-change-ships.svg)

_How a change ships. The yellow steps are where a person decides. Everything else can fail the work and send it back._

## Eight checks on every pull request

An agent cannot see the page it builds, so the build looks at every page for it. Eight checks must pass before any pull request can merge.

- The site builds, and more than 800 unit tests pass.
- axe tests every page for WCAG A and AA failures at phone, tablet and desktop widths.
- Keyboard tests tab through each page and expect visible focus, in order.
- Reflow tests make sure nothing scrolls sideways at 320 pixels wide.
- Secret scanning, a dependency audit, dependency review and code scanning look for security problems.
- A metadata check keeps internal references out of a public repository.

A failing check blocks the merge. It does not matter who, or what, wrote the code.

## The review that said no

The teams write code with Claude Sonnet. A different model, Claude Opus, reviews their work, and it answers to me, not to them.

I asked for a script to clear out old branches and files. Before anything ran, Opus reviewed it for safety. Its verdict is the word at the top of this post.

The script would have deleted branches that were the only pointers to the old site's history. Without them, that history could have been lost for good.

We fixed it before anything ran. Every old branch became an archive tag, we took a backup, and we did a dry run first. Nothing was lost.

It did not scare me. Catching a mistake before it costs anything is exactly what I took this project on to learn.

## What still needs a person

Passing checks is not the same as being usable. No test can tell me how the site feels with a screen reader, or whether a photo description actually helps.

I decide what gets built, which facts we publish and which photos go up. I make the final call on every merge. When an agent gets something wrong, putting it right is my job, not the agent's.

## Help us find what the checks miss

If you browse with a screen reader or a keyboard, please try the site. Then tell us what is confusing, slow or impossible in our [screen reader and keyboard feedback issue](https://github.com/londonjs/website/issues/112). Name your screen reader, browser and device if you can.

You do not need agents, or open source experience, to contribute. Pick something from the [website issues](https://github.com/londonjs/website/issues), or open one for a problem you have spotted. A corrected date, a clearer sentence or a better photo description all count.

AI tools are welcome. Our [contributing guide](https://github.com/londonjs/website/blob/main/CONTRIBUTING.md) asks one thing above all: if you use them, say so, and read every line you submit. You are still the author.

For the story of the meetup itself, read [The first talk was mine: ten years of London.js](/blog/2026-12-30-ten-years-of-londonjs/).
