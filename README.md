# Shoresh / שורש

A free Hebrew learning app that runs in your browser. Look up and practice verbs, take a short daily speaking lesson, keep a journal in Hebrew, and solve crosswords with English clues and Hebrew answers.

There is nothing to install, no account and no build step. The tabs, buttons and headings are in English and Hebrew.

![Crossword on a computer](docs/crossword.png)

| Verbs | Words | Daily lesson |
| --- | --- | --- |
| ![Verb page](docs/verbs.png) | ![Words tab](docs/words.png) | ![Daily lesson](docs/learn.png) |

## Contents

- [What it does](#what-it-does)
- [Run it](#run-it)
- [Put it online with GitHub Pages](#put-it-online-with-github-pages)
- [Where your data is kept](#where-your-data-is-kept)
- [Hebrew audio](#hebrew-audio)
- [Project files](#project-files)
- [Change the content](#change-the-content)
- [Rebuild the verb data](#rebuild-the-verb-data)
- [Known limits](#known-limits)
- [Credits and licensing](#credits-and-licensing)

## What it does

### Verbs / פעלים

- 1,030 verbs with 26,200 forms: present, past, future, command and infinitive, where the verb has them.
- Search in English (`run` or `running`), in Hebrew, or by sound (for example `katavti`). You can also filter by verb pattern (binyan).
- Every form shows its spelling and its pronunciation in English letters, with the stressed part underlined. Vowel marks and English letters can be switched off.
- Tap a form to hear it.

### Words / מילים

- 674 words, each with its Hebrew spelling, English meaning and pronunciation, with the stressed part underlined.
- Search in English, in Hebrew or by sound (for example `me'il`).
- Browse by topic, such as clothes, food, places or travel and vehicles, and by level.
- Tap a word to hear it.

### Saved / שמורים

Keep the verbs you want to come back to.

### Practice / תרגול

Flashcards for speaking. You see the English, say the Hebrew aloud, then check yourself. Forms you get right come back after 1 day, then 3, 7, 16, 35 and 80 days. Choose the tenses, the group of verbs, and whether you speak as a man or a woman.

### Learn / לימוד

A lesson of about 20 minutes with four steps:

1. **Listen and repeat:** copy each sentence out loud.
2. **Say it from memory:** see the English and say the Hebrew.
3. **Build the sentence:** put the Hebrew words in order.
4. **Write your own:** use what you practised in the journal.

There are 87 sentences in 12 topics. The method rests on two well-supported ideas: recalling something from memory, and spacing out reviews.

### Journal / יומן

Write notes in Hebrew, English or both. Notes save as you type and can be searched. There is a writing idea each day, an on-screen Hebrew keyboard, and a button that reads your note aloud.

### Crossword / תשבץ

- The clues are in English and you type the answers in Hebrew. Across words run right to left.
- The whole puzzle fits on the screen, and most puzzles have 35 to 50 words. New puzzles are generated in the browser.
- Three levels, each with its own puzzle in progress:

| Level | Examples |
| --- | --- |
| Beginner / מתחילים | bus, to sit, to fly |
| Intermediate / בינוני | fork, peanut butter, grocery store |
| Advanced / מתקדמים | poetry, engineer, cottage, canned food |

- Letters keep their regular shape at the end of a word, so type `מ` rather than `ם`.
- Two numbers after a clue, such as `(4, 6)`, mean two words typed with no space. Skip apostrophes, as in `ג'ינס`.
- You can use the on-screen keyboard or a real one. On an English keyboard the keys follow the Israeli layout, so `T` types `א`.
- **Check** marks wrong letters. **Show letter** and **Show word** give help.

## Run it

The app loads its verbs from a separate file, and browsers block that when a page is opened by double-clicking. Serve the folder instead. With Python 3 installed, run this in the project folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Put it online with GitHub Pages

1. In the repository on GitHub, open **Settings**, then **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose the `main` branch and the `/ (root)` folder, then **Save**.

GitHub shows the address on the same page once the site is ready. On a free GitHub plan, Pages needs a public repository. A Pages site can be opened by anyone with the address, but your notes and progress stay in your own browser and are not part of the site.

To keep it on your phone, open the address there and use the browser's **Add to Home Screen** option.

## Where your data is kept

When you run the app yourself, everything you save stays in that browser's local storage:

| Key | Holds |
| --- | --- |
| `shoresh-v1` | Saved verbs, settings and flashcard progress |
| `shoresh-learn` | Lesson progress and streak |
| `shoresh-journal` | Journal notes |
| `shoresh-crossword` | Your puzzle for each level |

- The app itself sends nothing you write to a server. Some browsers offer online voices, which send the text being read aloud to the browser's maker.
- Clearing your browser's site data deletes your notes and progress.
- Browsers and devices do not share data, and there is no export button yet.

The app can also run as a Claude artifact, where the same data is synced through that artifact's private storage. The code detects this by itself; elsewhere that part does nothing.

The page loads two fonts, Rubik and Frank Ruhl Libre, from Google Fonts. Without a connection it uses standard fonts.

## Hebrew audio

Speech comes from the Hebrew voice on your device, so the quality varies. If you hear nothing, add a Hebrew voice in your device's text-to-speech or spoken content settings, then reload the page.

## Project files

| File | What it is |
| --- | --- |
| `index.html` | Page, styles, verb search, saved verbs and practice |
| `extra.js` | Words, Learn, Journal and Crossword |
| `content.js` | Lesson sentences, journal ideas, words, pronunciations and topics |
| `verbs.json` | Verb data used by the app, generated |
| `build/build.py` | Makes `verbs.json` from the source data |
| `build/check.py` | Looks for suspicious verb forms |
| `build/show.py` | Prints the forms of verbs by their ID |
| `build/glosses.txt` | English meanings |
| `build/heb_voc.tsv`, `build/heb_plain.tsv` | UniMorph source data, with and without vowel marks |

It is plain HTML, CSS and JavaScript with no framework or packages.

## Change the content

Edit `content.js`, then reload the page.

- `SETS` holds the lesson topics and sentences. `{man|woman}` marks words that change with the speaker.
- `PROMPTS` holds the journal ideas.
- `NOUNS` holds words, for the Words tab and the crossword, that are beginner level, unless they are also listed in `MOVE_UP`, which makes them intermediate.
- `WORDS2` holds intermediate words and `WORDS3` holds advanced words, written as `Hebrew=English` and separated by `;`.
- `SOUNDS` holds how each word is pronounced, with the stressed part between stars. `TOPICS` puts words into topics. `SAY_AS` adds vowel marks for words a voice could misread.
- `EASY_VERBS` and `HARD_VERBS` set the level of verbs, using the IDs in `verbs.json`.

The colors are at the top of the styles in `index.html`, in the `:root` rule. The app follows your device's light or dark setting.

## Rebuild the verb data

You only need this if you change something in `build/`. It uses Python 3 with no extra packages:

```bash
cd build
```

```bash
python3 build.py
```

```bash
python3 check.py
```

`check.py` prints forms worth a second look, followed by the number of forms. A few lines marked `novowel` are expected: those forms carry their vowel in the letter `ו`.

## Known limits

- The English meanings, pronunciations, lesson sentences, crossword clues and Hebrew labels were written with AI help and have not been checked by a native speaker. Check anything that matters.
- Longer instructions are in English only.
- On small phones the crossword squares are small, because the whole puzzle is kept in view. The arrow buttons beside the clue move between words without tapping a square.

## Credits and licensing

- Verb conjugations come from [UniMorph Hebrew](https://github.com/unimorph/heb), drawn from [Wiktionary](https://www.wiktionary.org/), under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). They were changed for this project: errors were corrected, 36 verbs were added, and meanings and pronunciations were added.
- `verbs.json` and the `.tsv` files are therefore shared under CC BY-SA 3.0. If you reuse them, keep this credit and the same license.
- No license has been chosen for the rest of the code, so by default all rights are reserved.
- The idea was inspired by [Pealim](https://www.pealim.com/). This is a separate project, not connected with Pealim, and it uses none of Pealim's data or code.
