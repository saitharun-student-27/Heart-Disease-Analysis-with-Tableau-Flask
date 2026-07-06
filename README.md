# Heart Disease Analysis with Tableau & Flask

A single-page Flask web app presenting an interactive Tableau Public dashboard and story on heart disease risk factors — age, gender, lifestyle, and clinical indicators — with a clean, animated, portfolio-ready UI.

![Screenshot](screenshot.png)

## Features

- **Hero** — intro with animated visuals and CTAs to the Story and Dashboard
- **Problem Statement** — the health challenge this analysis addresses
- **Objectives** — goals of the analysis
- **Workflow** — timeline of the analysis process
- **Statistics** — animated counters for key figures
- **Story** — embedded Tableau Public story
- **Dashboard** — embedded Tableau Public dashboard
- **Key Insights** — findings from the data
- **Technologies** — tools and stack used
- **Connect** — compact developer/contact card

## Tech Stack

- Flask 3.0.3
- Bootstrap 5.3.3
- Font Awesome 6.5.2
- Vanilla JS (scroll animations, counters, sticky nav, Tableau embed loader)
- Tableau Public (embedded Story & Dashboard)

## Getting Started

```bash
pip install -r requirements.txt
python app.py
```

The app runs at `http://127.0.0.1:5000/`.

## Project Structure

```
app.py                  Flask entry point
templates/index.html    Single-page site template
static/css/style.css    Styles
static/js/script.js     Scroll animations, counters, Tableau loader
requirements.txt        Python dependencies
vercel.json             Vercel deployment config
```

## Deployment (Vercel)

This app is configured to run on Vercel via its Python (WSGI) runtime.

1. Install the Vercel CLI: `npm i -g vercel` (or use `npx vercel`)
2. From the project root, run `vercel login` then `vercel` (preview) or `vercel --prod` (production)

Or deploy from the [Vercel dashboard](https://vercel.com/new) by importing this Git repository — it will pick up `vercel.json` automatically.
