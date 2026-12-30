---
title: 'Rebuilding london.js.org in the open, with AI agent teams'
date: 2026-12-30
type: article
summary: 'How we rebuilt london.js.org as an open source project, where AI agent teams help, and which decisions still need a person.'
author:
  name: James McLeod
  role: Open Source Program Lead, NatWest Group
  linkedin: https://www.linkedin.com/in/jamesmcleod/
draft: false
---

We rebuilt london.js.org, and the new site went live on 28 December 2026. The code is open source on GitHub, in [londonjs/website](https://github.com/londonjs/website). You can read it, question it and help improve it.

Some of the work was done by AI agents. Here is how that works, and where people still come in.

## Two agent teams

James McLeod, one of our organisers, built two teams of Claude agents. Each has a name.

- **Pica the magpie** is team alpha. Pica looks after the website and its accessibility.
- **Erin the hedgehog** is team bravo. Erin looks after infrastructure, hooks and security checks that fail closed.

"Fail closed" means that if a check cannot confirm something is safe, the answer is no.

The teams work from written work items and open pull requests. An independent AI review reads every agent pull request. James then merges it. Nothing merges without passing checks.

## What the checks look for

Accessibility checks run on every pull request to the main branch. They build the site and open every page in a browser.

- Automated axe tests look for WCAG A and AA failures, including WCAG 2.2 AA rules, at phone, tablet and desktop widths.
- Keyboard tests press Tab through each page at phone and desktop widths. Every control must be reachable, in order, with visible focus.
- The same tests check the skip link and the size of small targets.
- Reflow tests make sure no page scrolls sideways, down to 320 pixels wide.
- Further tests look for broken links and images.

A failing check blocks the merge. Other checks cover tests, the build, formatting, dependencies and secrets.

## What still needs a person

Passing checks is not the same as being usable. Automated tests cannot tell us how the site feels with a screen reader, or whether a description of a photo is helpful.

People also decide what to build and what to leave out. People confirm facts, decide which photos to publish and merge the changes. When an agent gets something wrong, a person is responsible for putting it right.

So we are asking for help. If you use a screen reader or a keyboard to browse, please try the site. Then tell us what is confusing, slow or impossible in our [screen reader and keyboard feedback issue](https://github.com/londonjs/website/issues/112). Name the screen reader, browser and device if you can.

## You can contribute too

You do not need agents, or experience of open source, to help. Browse the [London.js website issues](https://github.com/londonjs/website/issues) and pick something that interests you. If you spot a problem that is not listed, open an issue and describe it.

AI tools are welcome, and our contributing guide asks a few things of anyone who uses them:

- Say in the pull request which tool you used and what it did.
- Read every line. You are the author.
- Run the tests and the build yourself.
- Keep each pull request small, with one issue at a time.
- Never paste secrets or personal data into a tool.

Maintainers review by risk. Changes to dependencies, workflows or anything security-relevant get the closest look. The full rules are in the [contributing guide](https://github.com/londonjs/website/blob/main/CONTRIBUTING.md).

First contributions are welcome. A corrected date, a clearer sentence or a better photo description all count.

## Talk to us about it

We would like to hear how you use AI agents in your own projects, including what has not worked. That could make a good talk. [Give a talk](/speak/) explains how to send an idea.

[Join London.js on Meetup.com](https://www.meetup.com/london-js/) to follow along and meet others building with JavaScript.

_An AI assistant drafted this post, and James checked every line before it was published._
