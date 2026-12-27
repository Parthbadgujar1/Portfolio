# Parth Badgujar · Orbit portfolio

Extract this entire ZIP and open **index.html** in a modern browser with JavaScript enabled. The site uses local HTML, CSS, JavaScript, images, fonts and three PDFs. No package installation, API key or build step is required. Repository links, client sites and social profiles need an internet connection.

## Exploring the site

- **Orbit** opens in a spaceship studio. Select the sun or moon for the illustrated day or night scene. This setting is kept on your own device when local storage is available. The clock shows Indian Standard Time.
- Select **Ask Nova** on the robot or press **/** or **Ctrl/⌘ K**. When the top illustration scrolls away, a small robot button in the header opens the same guide. Press **Escape** to close it. Use **Reset** to clear your conversation.
- Try “Show me the best ML projects”, “Where can I start learning?”, “What are you building now?”, “Find SQL” or “Switch themes”. Name a specific project, then ask “What was your role?” or “What were the results?”.
- Nova uses local keyword search, project names, ranked matches and prepared replies. It can point to public project records, the résumé and specific book pages. The search can miss unusual wording. Try an exact project name or the project archive. It does not run a remote chat model. The conversation stays in the open page and is cleared on reload.
- After an answer, **Read aloud** appears if the browser offers a local English speech voice. Playback always starts on request. No microphone is used. Closing the guide stops speech.
- Choose **Horizon** for the mountain scene or **Particles** to explore the sculpture. The pause control stops decorative motion. The page honours reduced-motion preferences.
- Drag the sculpture or focus it and use the arrow keys to rotate it. While the animation plays, double-click or press Enter to scatter the points. Use the controls below it to pause or switch shapes. The animation respects reduced-motion preferences.
- Choose **Recruiters**, **Students** or **Collaborators** to change the three featured cards. Each selection keeps the full project archive available. Collaboration links open the visitor’s email app with a suggested subject.
- Open **All projects** to search and filter the 32 projects, including nine case studies. Each detail view has its own address, such as `index.html#project/concrete`. Use Escape to return. Open a chart in a new tab to inspect it at full size.
- **Work in progress** links to eight project records, including the Doraha proposal. Search for `work in progress` in the archive to see them together.
- Open **Websites** to visit VishX Technologies, UORA Publications, Satya Cabs & Holidays, Nirvona Education Tech, ORLUNE, my personal portfolio, Adv. Ramesh Dhakane and BrainSmart School. Each link opens in a new tab. Hover or focus to preview the artwork on desktop. Touch layouts show illustrations beside the links.
- In **Model lab**, compare the two honeypot runs and the two time windows of the MuleRing benchmark. The dots are grouped by outcome. The site displays recorded evaluation results and does not run the models.
- The forecasting exercise uses three fixed example weeks plus the visitor’s choice for week four. The mean and median update locally. The FinSight case study contains the separate test results from the project.
- Open **Dual-Axis Solar Tracker** in the archive to see the original hardware photographs. The gallery is also available at `solar.html`.
- Under **Experience**, expand **Internship offers & selections** to see offers separately from roles. **About** includes hackathons, exhibitions, certificates and assessments.
- **Books** includes both full December 2026 manuscripts. Each cover opens the associated PDF. Topic links use the physical PDF page number. Readers that ignore page links may open the first page instead.

## Editing

| File | Contents |
| --- | --- |
| `index.html` | Introduction, selected cards, website links, education, biography, work in progress, books, metadata and contact links |
| `js/content.js` | Archive entries, studies, experience, offers, skills, events and credentials |
| `js/site.js` | Navigation, project views, model comparisons and email copy |
| `js/field.js` | Particle geometry, WebGL drawing, Canvas fallback and input controls |
| `js/orbit.js` | Three scenes, star trails, birds, clock, audience choices and the forecast exercise |
| `js/guide.js` | Offline search, project aliases, question matching and shortcuts |
| `js/nova.js` | Conversation, navigation, keyboard and optional local speech |
| `js/motion.js` | Gallery selection, pointer effects and scroll animations |
| `js/theme.js` and `style.css` | Colour modes, type, layout and breakpoints |
| `charts/` and `images/` | Local charts, project artwork, favicon and photos |
| `books/` | Full manuscripts and cover images |
| `Parth_Badgujar_Resume.pdf` | Updated one-page public résumé |

The Orbit illustrations are original AI-generated interpretations of Parth’s portrait. His original photo appears under About. The dawn and dusk landscape illustrations are also AI-generated. The birds and particle sculpture are drawn in the browser. The SVG covers illustrate the projects.

When changing a website address, update both its link in `index.html` and its record in `js/content.js`. Keep project IDs stable for shared links. When changing a result, update the corresponding card, comparison text and chart as well. The comparison source buttons use the evidence links in the Honeypot and MuleRing records.

## Publishing

Upload the extracted files and directories together with `index.html` at the site root. For GitHub Pages, copy the contents into the chosen publishing directory, including `.nojekyll`. The paths work under a repository subdirectory such as `/Portfolio/`. If you change domains, update the social preview image URL in `index.html`.

The portfolio was updated on 27 December 2026. Update the DevNest role after 13 January 2027, along with the homepage status, introduction, About section, Nova’s prepared replies and résumé. Check the status of Skill Nex Gen and the Aether application when they change.

Publishing the folder makes both manuscripts and the updated public résumé downloadable. The résumé uses email, GitHub, LinkedIn and the portfolio link for contact. The archive excludes private offer letters, group invitations, raw project folders and scans of certificates.

DM Sans, DM Mono and Space Grotesk are bundled with their SIL Open Font License files in `fonts/`.
