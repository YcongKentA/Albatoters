# ALBATOTERS — SOUNDTRACK YOUR STORY

A responsive personal music vlog and music-discovery website created by **Team Albatoters**. The project introduces visitors to featured artists, mood-based music recommendations, music stories, and a personal listening journal.

## Project pages

| File | Description |
|---|---|
| `index.html` | Homepage, featured artists, and featured music content |
| `mood-match.html` | Interactive mood selection and artist recommendations |
| `artist.html` | Seven featured artists, song lists, Spotify embeds, and artist search |
| `vlog.html` | Music stories with category filters |
| `about.html` | Team information and personal listening journal |
| `contact.html` | Validated contact form that prepares a message for copying |

## Features

- Responsive layout for desktop, tablet, and mobile screens
- Shared navigation with a mobile menu
- Dark and light themes, with the selected theme saved in browser storage
- Interactive mood-based artist recommendations
- Search and result count for the artist library
- Category filters for music stories
- Seven featured artists with Spotify listening embeds and external song-search links
- Listening journal with create, display, and delete functions
- Contact form with required-field and email-format validation
- Prepared contact message with copy-to-clipboard support and a manual-copy fallback
- Reduced-motion styling for visitors who prefer less animation

## Requirements

- A modern web browser with JavaScript enabled
- Internet access for Google Fonts, Spotify embeds, and external Spotify links
- No package installation or build step is required

## Run the website locally

1. Download and extract the project ZIP.
2. Open the `Albatoters-main` folder in Visual Studio Code or another code editor.
3. Open `index.html` directly in a modern browser, or use the VS Code **Live Server** extension.
4. Navigate through the website using the shared navigation menu.

A local static server is recommended for consistent browser behavior. Some embedded and external services require an internet connection.

## Project structure

```text
Albatoters-main/
├── index.html
├── mood-match.html
├── artist.html
├── vlog.html
├── about.html
├── contact.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── Taylor.jpg
    ├── Joji.jpg
    ├── baiarthur.jpg
    ├── Laufey.jpg
    ├── mgabai.jpg
    ├── Bruno.jpg
    └── theweek.jpg
```

## Data and privacy notes

This version is a **static front-end website**. It does not use a server, user account system, or cloud database.

- The theme preference is stored in the visitor's browser using `localStorage`.
- Listening journal entries are stored in that same browser using `localStorage`. They are not uploaded, shared, or synchronized to another browser or device.
- Clearing browser site data may remove locally saved preferences and journal entries.
- The contact form validates the visitor's input and prepares a message that can be copied into an email or messaging application. It does not automatically send or store the message.
- Spotify embeds and external listening links are provided by Spotify. Their availability and playback behavior may depend on the visitor's region, browser, network, and Spotify settings.

## Features not included in this release

The following require additional backend services and are not represented as completed features:

- User registration, secure login, password reset, and account management
- Cloud database and synchronization of user data across devices
- Server-side administrator dashboard or content management
- Automatic contact-message delivery or storage
- User-generated public comments, reviews, or community posts

A production account system requires a configured authentication provider, database, access-control/security rules, deployment settings, and testing. A front-end-only login mockup is not secure authentication.

## Final testing checklist

Before presenting or submitting the project, the team should complete these checks in the actual presentation environment:

- [ ] Open each of the six HTML pages and confirm that it loads without errors.
- [ ] Test every navigation link and the mobile navigation menu.
- [ ] Switch between dark and light themes, then refresh to confirm the preference remains saved.
- [ ] Select each mood and confirm that a recommendation appears.
- [ ] Search for an artist and test a search with no matching result.
- [ ] Test every music-story category filter
- [ ] Open the Spotify embeds and song links using the presentation internet connection.
- [ ] Add a listening journal entry, refresh the page, and delete the entry.
- [ ] Submit the contact form with missing or invalid information, then submit valid information and test the copy/manual-copy behavior.
- [ ] Check the layout at desktop, tablet, and mobile widths.
- [ ] Verify that the team names, roles, descriptions, images, and sample story content are accurate and approved by all members.

## Credits

**Team Albatoters** — a student project about music discovery, personal listening experiences, creativity, and web development.

© 2026 ALBATOTERS. All rights reserved to their respective content owners. Artist names, music references, and Spotify services belong to their respective owners.
