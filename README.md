# Kochwelt

A German recipe website with a recipe of the day, further recipes with an ingredient calculator (ingredients scale with the number of portions), an article about pans vs. woks, a contact form and legal pages.

Kochwelt was created as a team project during the training at the Developer Akademie and serves educational and demonstration purposes only.

## Live

https://kochwelt.wilhelm-global.com

## Technologies

- HTML5
- CSS3 (responsive, locally hosted Raleway font)
- Vanilla JavaScript (no framework, no build step)
- Hosting: Cloudflare Workers (static assets), deployed by Cloudflare Workers Builds from the `main` branch

## Run locally

The header and footer are loaded with `fetch`, so the site has to be served over HTTP:

```bash
git clone https://github.com/viktor-wilhelm/Kochwelt.git
cd Kochwelt
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Authors

- Frederic Paetzold
- Laurin Antonin Herteux
- Lydia Lehnert
- Viktor Wilhelm
