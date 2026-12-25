# HEPTA

[Visit the project website](https://intelligent-interaction.github.io/HEPTA/)

Can a robot take care of a home for an entire week? HEPTA tests how a robot remembers requests, adapts its plans and completes household tasks as the home changes over seven days.

This repository hosts the public website. Week 01 follows a family preparing for Christmas. The benchmark code and evaluation protocol are still in development.

## Run locally

The site uses plain HTML, CSS and JavaScript. Download the versioned videos once with the GitHub CLI and start a static server.

```sh
gh release download site-media-01 --repo Intelligent-Interaction/HEPTA --pattern '*.mp4' --dir site/media
python -m http.server 8000 --directory site
```

Open [the local site](http://localhost:8000/). The full film plays with sound when you select **Watch video**.

## Publish

Updates to `site/` on `main` trigger the Pages workflow. The build checks the videos against `videos.sha256` and deploys only the contents of `site/`. To replace the media, publish a new set of website videos and update the release tag and checksums together.
