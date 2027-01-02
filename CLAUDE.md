# Animation Production Lab

Interactive HTML lessons on animation and film production for a 14-year-old
learner: visual, predictable, self-paced. Used mainly on an iPad or phone.
Deployed by Netlify from `main` (static files, no build step).

## Layout
- `index.html`: module cards. Turn a "coming soon" slot into a `.lab-card`
  when a module is built, and update the footer count.
- `labs/*.html`: one self-contained file per module (inline CSS and JS).
  `overview-lab.html` is a slide deck (fixed 16:9 stage, built with the
  `frontend-slides` skill). Later modules are scrolling pages in the style of
  the sibling `geometrylearninglab` project, so they work in portrait.
- The scrolling labs (story, camera, timing, principles) share identical CSS and
  a SHARED BLOCK of JavaScript (buttons, sliders, sound, characters, story film,
  studio, quiz). Edit it in `story-lab.html`, then run `node tools/sync-shared.js`.
- Saved on the device (localStorage): `animlab.look` (studio choices, used by all
  scrolling labs), `animlab.sound`, `animlab.story` (Module 01, reused by 02),
  `animlab.board` (02), `animlab.flipbook` (03), `animlab.show` (04).

## Rules
- Plain HTML/CSS/JS, no libraries. Fonts: Baloo 2, Nunito Sans, JetBrains Mono.
- Palette: bg `#17151F`, card `#211E2E`, primary `#FF5A4E`, secondary
  `#FFC53D`, success `#6EE7B7`, text `#F4F1EA`.
- Nothing moves until the learner taps. No "Reduce motion" button: follow the
  device setting with `@media (prefers-reduced-motion:reduce)` for decorative
  effects. Lesson demos still play on request.
- One plain sentence explains each control. Quizzes are calm, with no scores.
- Four button types, never mixed (copy them from `overview-lab.html`): red raised =
  make something happen; joined bar with round markers = pick one; sliding switch
  = on/off; grey outline = helper (start over, close). A Play button must show
  that it is running ("■ Stop" with a filling bar).
- Touch first: large tap targets, nothing that depends on hover.
- Give every experiment several things to customize (the learner asked for this):
  choices, sliders and a "Surprise me" button, with visibly different results.
- Running example: Dot, a ball who wants a star on a high shelf.
- Do not put the learner's name or personal details in this repo.

## Checking
- `node tools/check-lab.js labs/<file>.html index.html`
- `node tools/sync-shared.js --check`
- `node tools/serve.js`, then open `http://127.0.0.1:8765/` (stop it afterwards).
- Commit or push only when asked. A push to `main` goes live.
