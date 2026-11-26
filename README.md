# opengpu

Public documentation and discussion for the **Open Finnish GPU initiative** and
the **ValoX path tracing / ML inference API**.

Website: **https://timosaarinen.github.io/opengpu/**

Early research and development; the website describes goals, not a finished
hardware product or a stable API.

## Website

The site is plain HTML and CSS in `docs/index.html`, with no build dependencies.
GitHub Pages publishes `docs/` from `main` automatically after a push.

To preview locally, run `python -m http.server 8000 --directory docs` and open
http://localhost:8000/.

Use this repository's issues for ideas and discussion.

## Capture links for issue comments

Use [tools/publish-captures.py](tools/publish-captures.py) to publish selected
screenshots/short captures under `internal/images/` and obtain immutable public
image links, optionally posting them to an issue in one command. See the
[capture workflow](internal/images/README.md). The tool uses an isolated worktree
and needs no separate image-hosting service.

The background is a curated ValoX forest render: a looping camera flight over
moonlit water and volumetric mist. It is an offline-rendered video, not an
interactive browser renderer. The page offers a pause button and uses a still
image by default when reduced motion or data saving is requested.

## Tuonela browser demo

`docs/tuonela/` is a minified release build of the Tuonela Walk browser demo
(https://timosaarinen.github.io/opengpu/tuonela/), produced by the Tuonela Walk
release packager and copied here unchanged. Do not edit it by hand. Its service worker supplies the cross-origin isolation that
the threaded WebAssembly needs, because GitHub Pages cannot send those headers.

The current release candidate requires WebGPU. It includes experimental learned
ESPCN reconstruction and motion-guided frame interpolation; it is not NVIDIA DLSS
or AMD FSR. Model provenance and the Apache-2.0 license ship under
`docs/tuonela/models/`. `docs/tuonela/release.json` identifies the exact app and
shared-library revisions. Quality and performance are still under evaluation.

## Christmas Card Maker 2026

Try the [free browser demo](https://timosaarinen.github.io/opengpu/christmas-card-maker/)
to personalize a Cottage or Riverlight card. The preview is watermarked.
Image and video rendering are available in the full edition when it ships.

`docs/christmas-card-maker/` contains the generated public runtime. The
product page loads one versioned runtime directory. The
[release manifest](https://timosaarinen.github.io/opengpu/christmas-card-maker/release.json)
records the variant, source revisions and file hashes.
