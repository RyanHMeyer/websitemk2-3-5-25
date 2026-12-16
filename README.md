# Ryan Harrison Meyer — Personal Website

My personal portfolio and resume website, built from scratch with plain **HTML, CSS and JavaScript** and served by a small **Node.js / Express** server.

## Features

- **Animated binary background:** a full-screen wall of 1s and 0s that keeps flipping in a rolling wave behind the content.
- **"Filled with…" glitch text:** on the home page, a word scrambles into binary and resolves into the next word (Passion, Progress, Dedication, Potential, Leadership, Purpose).
- **Dark mode:** a lightbulb button in the bottom-left corner switches between light and dark themes. The choice is saved in `localStorage`. With no saved choice, the site follows the device's `prefers-color-scheme` setting. The theme loads in `<head>`, so pages never flash the wrong theme.
- **Shared header:** the navigation header lives in one file, `header.html`, and each page loads it with `fetch()`.
- **Mobile layout:** on screens 600px wide or less, the links move into a menu button, the binary background is removed, the header stops being fixed, sizes switch to `rem` so text stays readable, the photo is centered and tap targets are larger.
- **Scraper-resistant contact info:** the email address and phone number are not in the HTML as plain text. They are stored Base64-encoded and decoded in the browser, which stops simple scrapers that only read the raw HTML.
- **Silly page:** a "Thoughts on chocolate milk?" form that honks when you submit it. Answers are validated, saved in a SQLite database and shown on the Thoughts page with the average rating.

## Pages

| Page | File | Contents |
| --- | --- | --- |
| Info | `index.html` | About me, photo and contact links |
| Experience | `experience.html` | Leadership, competitions and work history |
| Education | `education.html` | Schools, degree, GPA and coursework |
| Silly | `silly.html` | Chocolate milk form |
| Thoughts | `thoughts.html` | Everyone's answers and the average rating |
| Projects | `projects.html` | Placeholder (hidden from the navigation for now) |

## API

| Route | What it does |
| --- | --- |
| `POST /api/thoughts` | Checks and saves a new answer |
| `GET /api/thoughts` | Returns every answer, newest first |
| `GET /api/thoughts/stats` | Returns the number of answers and the average rating |

## Color Palette

![Color palette](docs/color_palette_1.png)

| Color | Hex | Used for |
| --- | --- | --- |
| Dark teal | `#1A3636` | Header, content sections, dark-mode binary text |
| Slate green | `#40534C` | Page background (light mode), dark-mode borders and banner |
| Sage green | `#677D6A` | "Filled with" banner (light mode) |
| Sand | `#D6BD98` | Links, section text, header border, lightbulb button |

Dark mode adds `#0F1F1F`, a deeper shade of `#1A3636`, for the page background.

## Project Structure

```
├── server.js               # Express server: serves everything in public/ and runs the API
├── database.js             # Creates the SQLite database and holds the SQL queries
├── package.json            # Project info, dependencies and the "npm start" script
├── package-lock.json       # Exact dependency versions (created by npm)
├── public/                 # Everything the browser is allowed to load
│   ├── index.html          # Info / home page
│   ├── experience.html     # Experience page
│   ├── education.html      # Education page
│   ├── projects.html       # Projects page (placeholder)
│   ├── silly.html          # Chocolate milk form
│   ├── thoughts.html       # Everyone's answers
│   ├── partials/
│   │   └── header.html     # Shared header and dark-mode button, loaded into each page
│   ├── css/
│   │   └── styles.css      # All styling, including dark mode and the mobile layout
│   ├── js/
│   │   ├── javas.js        # Binary background, glitch text, header and menu, contact decoding
│   │   ├── theme.js        # Dark-mode setup and toggle
│   │   ├── silly.js        # Honk, form validation and submitting
│   │   └── thoughts.js     # Loads and displays the answers
│   ├── audio/
│   │   └── honk.wav        # Bicycle horn (CC0, from OpenGameArt)
│   └── images/
│       └── Ryan_Meyer.jpg  # Profile photo
└── docs/                   # Reference images, not part of the website
```

## Contact

- [LinkedIn](https://www.linkedin.com/in/ryan-harrison-meyer-687700187/)
- [GitHub](https://github.com/RyanHMeyer)
