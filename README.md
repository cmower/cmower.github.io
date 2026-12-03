# Christopher E. Mower’s website

[cmower.github.io](https://cmower.github.io/) is a static Jekyll site. You can make routine updates in GitHub’s file editor. Once the changes reach the GitHub Pages publishing branch, Pages builds the HTML.

## Preview on your computer

From the website folder, start the local server with the command below. On Ubuntu 22.04 the Bundler command is named `bundle3.0`. If your installation calls it `bundle`, use that name instead.

```sh
bundle3.0 exec jekyll serve
```

Open [localhost:4000](http://localhost:4000/) in your browser. Leave the terminal running while you edit the site. After saving a change, refresh the browser to see it. Press **Ctrl+C** in that terminal to stop the server.

On a fresh checkout, install the dependencies once before starting the server. With Ruby, its development headers, Bundler and a C/C++ compiler installed, run the following from the website folder.

```sh
bundle3.0 config set --local path vendor/bundle
bundle3.0 install
```

To generate the HTML by itself, run `bundle3.0 exec jekyll build`. The result is in `_site/`.

## Reuse a collaborator’s profile

Add a single line to [_data/people.yml](_data/people.yml) with their name and preferred public profile.

```yaml
Jane Smith: https://example.org/jane
```

Use `Jane Smith` in a paper’s author list and `[Jane Smith]` in a news item. Both pick up the same URL the next time the site builds. You can also use `[Prof. Smith][Jane Smith]` to change the wording in news. Authors who have no profile entry appear as plain text.

Enter full names in the author list. The site displays `Jane Smith` as **J. Smith** and `Christopher E. Mower` as **C. E. Mower**. For a compound surname or a preferred publication name, add an entry such as `Emmanuel Vander Poorten: E. Vander Poorten` to [_data/bylines.yml](_data/bylines.yml).

## Add news

Prepend one entry to [_data/news.yml](_data/news.yml). Choose a tag from the existing entries, use a month in `YYYY-MM` format, and write the announcement on the indented line. Markdown links and emphasis work.

```yaml
- month: "2026-11"
  tag: Software
  text: >-
    I released the [code](https://example.org/code) for a project I worked on with [Jane Smith].
```

The first six entries appear under **News**. All remaining entries are available under **Show older news**. You control the order within each month.

## Add a paper

Create a Markdown file such as `_papers/my-new-paper.md`, or copy an [existing paper](_papers/haptile.md). Paste this template and replace the example values.

```markdown
---
title: "My new paper"
issued: "2026-11"
authors:
  - Christopher E. Mower
  - Jane Smith
venue: "Conference or journal name"
links:
  Paper: https://example.org/paper
  Code: https://example.org/code
---
```

The title, release date and author list are enough for a text-only entry. Use `YYYY-MM` or just `YYYY` for `issued`. Papers are sorted newest first and grouped by year automatically. The first resource links the title. Set an optional `primary` URL to choose another destination.

To hide a paper temporarily, add `published: false` above the closing `---`. Remove that line when the paper is ready to display again.

The `venue` appears in bold directly beneath the title. Add or remove lines under `links` for a dataset, video, BibTeX, or any other resource. A local file can use a path such as `data/my-paper.bib`.

For a thumbnail, set `image: images/my-paper.jpg` above the closing `---`. To animate it, add `Animation: images/my-demo.gif` under `links`. The GIF plays inline, and readers who prefer reduced motion see the still image. If you have a smaller animated preview, set the optional top-level `animation` field to its path. The Animation link still opens the original. Use `image_alt` for details the title does not convey.

Write notes below the closing `---`. To highlight an award or significant achievement in red, put `{: .achievement}` immediately below its paragraph.

```markdown
Best open-source software award at [Hamlyn Symposium 2024](https://h2020faros.eu/post/2024-06-28-hamlynossaward/).
{: .achievement}
```

To use named profile links in notes, put `{% include people-references.md %}` on a separate line at the bottom of the file.

## Edit the profile or software

- The short introduction and portrait are in [index.html](index.html). The portrait uses [images/me2.jpg](images/me2.jpg) and CSS supplies the circular crop.
- The full biography and its links are saved in [_archive/long-bio.md](_archive/long-bio.md) for future editing. Jekyll excludes that directory from the published site.
- Add a project anywhere in its category in [_data/software.yml](_data/software.yml). Give it a name and description. For GitHub projects, set `repository` to the current `owner/name`. An optional `url` overrides the title link. Set `documentation` to the URL of the package guide to show a **Documentation** button.
- Each category shows active repositories first, then archived ones. Within each group, projects with more stars come first and ties are alphabetical by project name. The page fetches stars, forks, and archive status from GitHub on each visit and updates the order. Set `stars`, `forks`, and, for archived repositories, `archived: true` to show saved values while GitHub is unavailable.
- The shared navigation and footer are in [_layouts/default.html](_layouts/default.html). Both pages use [stylesheet.css](stylesheet.css).
