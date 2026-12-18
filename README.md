# Vishal — Personal Portfolio

A responsive, light-theme personal portfolio built with plain HTML, CSS and JavaScript.

## Run
1. Extract the ZIP.
2. Open `index.html` in a browser, or open the folder in VS Code and run with Live Server.

## Before publishing — important customisation
Open `script.js` and replace:
- `WHATSAPP_NUMBER = "91YOURNUMBER"` with your WhatsApp number including country code, digits only (India: 91 followed by your number).
- `PUBLIC_EMAIL = "your-email@example.com"` with your real email address.

Also review `index.html`:
- Add your actual skills only. The skills section is an editable starter list.
- Replace sample project concepts with your real projects, screenshots and working demo/source links.
- Add your preferred profile photo if you want one. The hero currently uses a typographic avatar.
- Confirm the exact official spelling of your school and institute name before publishing. The supplied text uses “Dayanand Public School, Nasirpur” and “HARTRON, Ambala City”.

## WhatsApp integration
The contact form validates the fields and opens `https://wa.me/` with a pre-filled message. The visitor must press Send in WhatsApp. No message is silently sent and no backend is required for this click-to-chat flow.

## Files
- `index.html` — content and sections
- `style.css` — light visual theme and responsive layout
- `script.js` — mobile menu and WhatsApp integration


## Theme and mini projects update

The site now uses a dark navy and purple color palette. A new **Mini Projects** section contains four working browser-based demos:
- Calculator (basic arithmetic)
- To-Do List (add, complete and delete tasks; tasks are kept for the current page session)
- Quiz App (five web-fundamentals questions with score and feedback)
- Digital Clock (uses the visitor's local device time)

All four demos use plain HTML, CSS and JavaScript. No frameworks or build tools are required. The WhatsApp number and public email placeholders are unchanged; update them in `script.js` before publishing.


## Latest requested changes

- Removed the old Projects section and its navigation link.
- Kept the four interactive Mini Projects: Calculator, To-Do List, Quiz App and Digital Clock.
- Changed the visual theme to premium light teal and white.
- Set the contact form WhatsApp destination to `919518443449` (India country code + number).

### WhatsApp form behaviour
Submitting the contact form opens WhatsApp with the visitor's entered details and message pre-filled for the configured number. The visitor must press **Send** in WhatsApp. A static HTML/CSS/JavaScript website cannot send WhatsApp messages silently or directly without the visitor's action and an authorized WhatsApp Business/API setup.


## Mini projects — fixed and tested
The JavaScript selector helper now supports both single and multiple element selection.
This fixes a startup error that previously stopped the rest of the JavaScript file, so
the mini-project event handlers could not run. The calculator supports mouse and
keyboard input, the to-do list saves tasks in this browser, the quiz supports scoring
and restart, and the digital clock updates every second.

Open `index.html` in a modern browser. If you are opening an older extracted copy,
extract this updated ZIP into a new folder and open the new `index.html`.
