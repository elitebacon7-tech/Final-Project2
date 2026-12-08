# Dreamscape

**An interactive dream journal.** Dreamscape lets you record your dreams, explore possible symbolic meanings, and notice the themes that return over time.

**Live site:** (https://elitebacon7-tech.github.io/Final-Project2/?title=&date=&description=I+was+flying+in+a+cloud+then+I+fell+quickyl&emotion=Afraid#journal)

## Concept and Intended Audience

Dreams fade within minutes of waking. Dreamscape is a calm, night-sky themed space where you can catch a dream before it disappears, then turn it into something to reflect on. You write what happened and choose how it made you feel. The site then highlights familiar dream symbols in your description and offers gentle reflective prompts.

It is meant for anyone curious about their dreams: students, journal keepers, and creative people looking for inspiration. The interpretations are prompts for reflection, not diagnoses or predictions.

## The Three Primary Interactions

### 1. Dream Logging
You enter a title, date and description, then choose one of eight emotions from selectable cards. The form checks that the required fields are filled in and shows clear error messages next to each field without erasing what you typed.
*Purpose: transform a temporary memory into a structured personal record.*

### 2. Symbolic Interpretation
Clicking **Explore My Dream** runs a rule-based keyword engine written in JavaScript. It does not use AI. It lowercases the description and checks it against a library of 25 dream symbols. A regular expression with word boundaries (`\b`) matches whole words only, so "fall" matches "I began to fall" but not "waterfall". Each symbol is shown once, along with the word that triggered it. The results show a summary, recognised symbols, possible meanings, a reflection based on the chosen emotion, and reflective questions. Dreams with no recognised symbols still receive an emotion-based reflection.
*Purpose: transform written content into an interactive reflective experience.*

### 3. Dream Archive
Dreams are saved with `localStorage` and remain after the page is refreshed. Saved dreams appear as cards that you can open, edit (symbols are re-detected from the new text), delete after confirmation, search by title or description, and filter by emotion. The **Your Dream Patterns** section counts total dreams, your most common emotion, your most frequent symbol and this month's dreams, and shows a CSS bar chart of symbol frequency. The journal can be exported to and imported from a JSON file.
*Purpose: let users revisit experiences and recognise recurring themes over time.*

## Technologies and Tools

- HTML5, CSS3 and vanilla JavaScript (no frameworks, libraries or build tools)
- Browser `localStorage` with `JSON.stringify()` and `JSON.parse()`
- Google Fonts: Cormorant Garamond and Inter
- GitHub and GitHub Pages for hosting

### File Structure

| File | Purpose |
| --- | --- |
| `index.html` | Structure of the three views: Home, Record a Dream, My Journal |
| `style.css` | Colours, typography, layout, night-sky animation, responsive rules |
| `dream-symbols.js` | Data only: the 25 symbols, emotion reflections and questions |
| `script.js` | Behaviour: validation, interpretation engine, saving, journal, patterns |

## Responsive Design Approach

- A single-column, centred layout with a maximum width, built with CSS Grid and Flexbox.
- Media queries at 768px and 480px. Emotion cards change from four per row to two, dream cards and search controls stack, the navigation moves under the logo, and buttons become full width on phones.
- Headings scale with `clamp()`, and the page never scrolls sideways.
- Tested at 390px, 430px, 768px and 1440px wide.

## Accessibility Considerations

- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `footer`, `form`, `fieldset` and `legend`.
- A skip link and a visible focus outline on every interactive element.
- Emotion cards are real radio buttons, so they work with Tab and the arrow keys. The selected card also shows a check mark, so selection doesn't rely on colour alone.
- Every input has a label. Error messages are linked to their fields with `aria-describedby`, marked with `aria-invalid`, and focus moves to the first problem.
- An `aria-live` status message announces when a reflection is ready or a dream is saved or deleted.
- Delete confirmation uses the native `<dialog>` element, which opens on the safe "Keep It" option.
- Keyboard focus is moved to a sensible place after saving, deleting and cancelling.
- `prefers-reduced-motion` turns off all animation and smooth scrolling.
- Text colours meet WCAG AA contrast against the dark background (lowest measured ratio 6.1:1).
- User text is displayed with `textContent`, never `innerHTML`.

## Privacy

Dreams are stored only in the visitor's own browser on that device. They are not uploaded, synced or shared, and the site has no analytics. Clearing browser data deletes the journal, so the Export button provides a backup.

## Connection to Course Concepts

- **Interaction design.** The site responds to what the user writes, so every visit produces a different result. A printed dream dictionary can only be looked up; Dreamscape reacts.
- **User agency.** The user decides what to record, how the dream felt, and what each symbol means to them. The site offers possibilities ("sometimes associated with...") instead of answers, which keeps authority with the person reflecting.
- **Interface as experience.** The night sky, drifting clouds, glowing moon and slow motion are not decoration. They set a calm, between-sleep-and-waking mood that is part of what the project communicates.
- **Form and meaning.** The look and the purpose support each other: soft, dreamlike visuals for a reflective task, and a clear, accessible structure so the atmosphere never gets in the way of writing.

## Known Limitations

- The keyword engine does not understand context. "I was not flying" still matches Flying.
- Only words in the keyword lists are recognised.
- Saved dreams do not move between browsers or devices unless exported and imported.

## Credits

- Fonts: [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) and [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts, both under the SIL Open Font License.
- Emotion icons are standard Unicode emoji characters.
- The background (stars, moon, clouds, mist) is drawn entirely with CSS. No images are used.
- Symbol descriptions are general cultural associations written for this project for reflection purposes.

## AI Use Note

- Used to help order code and worked with Claude to figure out how to create the background.
- Helped order the README section
