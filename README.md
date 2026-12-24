# ERNIS website

[www.tangguangzhi.com](https://www.tangguangzhi.com/) is built by GitHub Pages from the root of `main`.

## Local preview

```bash
bundle install
bundle exec jekyll serve
```

Open [the local site](http://127.0.0.1:4000/). To check subpath support, run `bundle exec jekyll serve --baseurl /ernis-research` and open [the subpath preview](http://127.0.0.1:4000/ernis-research/). Use Jekyll's `relative_url` filter for internal paths.

## Home

Edit `index.md` for the introduction, title and illustrated portrait. The three profile links are in `_config.yml`. Restart Jekyll after changing the configuration.

All entries in `_data/news.yml` appear in reverse date order. Add `month_only: true` when the day is only for sorting. The link and its label are optional.

```yaml
- date: 2026-03-01
  title: New preprint posted
  summary: "We released a new preprint on trustworthy adaptation."
  link: https://example.com/preprint
  link_label: Read the preprint
```

## Projects

Edit `_data/projects.yml` to update the [funded projects page](https://www.tangguangzhi.com/projects/). Copy an entry for each new grant, in display order. Each output has a type, title, source and URL. Optional fields include `presentation` (such as Oral or J2C), `note`, `video` (YouTube) and `code`. The output count updates automatically.

## People

Add an illustrated square portrait to `assets/images/portraits/` and an entry to `_data/team.yml`. Omit `portrait` to use the ERNIS logo. The first side displays the short bio. The reverse displays the topic, research description and optional links.

```yaml
- name: New Member
  role: PhD candidate
  status: current
  start_year: 2026
  portrait: /assets/images/portraits/new-member.webp
  bio: A one-sentence introduction.
  topic: Research area
  research: A short description of the project and results.
  links:
    - label: Paper
      url: https://example.com/paper
```

Set `status: alumni` and add `end_year` to move someone to Past members. Each group follows file order.

## Photos

Add the gallery image and an optional smaller thumbnail to `assets/images/gallery/`. Add an entry to `_data/photos.yml`. The first image appears by default. Use `thumbnail_position` to adjust the vertical crop.

```yaml
- image: /assets/images/gallery/example.webp
  thumbnail: /assets/images/gallery/example-thumb.webp
  thumbnail_position: 40%
  title: Conference name and year
  location: City, Country
  caption: Description of the photograph for screen readers
```

## Blog archive

Existing blog URLs still work under `/blog/`. The main navigation is configured in `_data/navigation.yml`.

For a new post, create `_posts/YYYY-MM-DD-short-title.md` and include the following front matter.

```yaml
---
title: "Post title"
date: 2026-03-01
authors:
  - Your Name
tags:
  - tag-one
  - tag-two
summary: "1-2 sentence summary."
featured_image: /assets/images/blog/example.jpg
prompt_title: "Prompt used for this post"
prompt: |-
  Write a short blog post about ...
---
```

Then add your post content below the front matter.

`prompt` and `prompt_title` are optional. If provided, they are shown in a dedicated Prompt section on the post page.

For multiple prompts in one post, use:

```yaml
prompts:
  - title: "Initial prompt"
    text: |-
      First prompt text...
  - title: "Refinement prompt"
    text: |-
      Second prompt text...
```

### Blog Markdown support

Blog post content uses core GitHub Flavored Markdown behavior through Jekyll `kramdown` + `GFM` input, with scoped GitHub-like styling on post pages.

Supported core syntax includes:

- Fenced code blocks with language highlighting
- Tables
- Task lists (`- [ ]` / `- [x]`)
- Strikethrough (`~~text~~`)
- Autolink-style URLs and standard Markdown links
- Blockquotes, nested lists, and inline code

Non-goals:

- No unsupported GitHub Pages plugins are added
- No guarantee for non-core GitHub-only extensions beyond standard GFM/kramdown support
