# HEPTA

[Visit the project website](https://intelligent-interaction.github.io/HEPTA/)

Can a robot take care of a home for an entire week? HEPTA tests how a robot remembers requests, adapts its plans and completes household tasks as the home changes over seven days.

This repository hosts the public website. Week 01 follows a family preparing for Christmas. The benchmark code and evaluation protocol are still in development.

## Run locally

The site uses plain HTML, CSS and JavaScript. Download the versioned videos once with the GitHub CLI and start a static server.

```sh
gh release download site-tour-05 --repo Intelligent-Interaction/HEPTA --pattern 'tour*.mp4' --dir site/media
gh release download site-media-02 --repo Intelligent-Interaction/HEPTA --pattern '*.mp4' --dir site/media --skip-existing
python -m http.server 8000 --directory site
```

Open [the local site](http://localhost:8000/). The home tour pairs 10:00 and 20:00 views of each room under the Week 01 winter lighting profile. Snowfall continues across the lighting change using the simulated snow layers, with window visibility determined by a separate render pass. Select **Watch video** for the 158-second Edit 06 film with audio and optional English captions. The site serves 4K on larger screens and 1080p on smaller screens. Some silent demonstration loops use motion interpolation for smoother playback. The evaluation runs on the original simulation states.

## Publish

Updates to `site/` on `main` trigger the Pages workflow. The build checks the videos against `videos.sha256` and deploys only the contents of `site/`. To replace the media, publish a versioned set of website videos and update the release tags and checksums together. The current tour is downloaded first. The base release supplies all remaining videos.
