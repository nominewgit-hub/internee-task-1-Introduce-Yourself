# Introduction page

My personal page, in plain HTML, CSS and JavaScript. It shows what I study, what I am working on, my projects and my certificates.

**[Open the page](https://nominewgit-hub.github.io/internee-task-1-Introduce-Yourself/)**

![Introduction page with a portrait, key points and the project demo](docs/screenshot.png)

## About this task

This was task 1 of the Internee.pk frontend internship, 2026: introduce yourself with a web page. The first version had a short biography and a dark mode button. This version adds projects, certificates and a demo of my final year project.

## What is on the page

| Section | Content |
| --- | --- |
| At a glance | Main direction, current study and interests |
| Currently working on | A 40-second demo of my final year project |
| Networking and communication | Courses and certificates on my way into networking |
| Projects | Four projects, with links |
| Certificates | Issuer, date and a verification link where one exists |

## How it is built

- **HTML:** headings, lists and tables with real structure, so screen readers can follow it
- **CSS:** one set of colour variables for light mode and one for dark mode
- **JavaScript:** follows your device's colour setting and remembers your choice
- **Video:** loads only when you press play, so the page stays fast

The layout works on phones and large screens.

## Run it

Download the files and open `index.html` in a browser. There is nothing to install.

## Files

| Path | Content |
| --- | --- |
| `index.html` | The page |
| `style.css` | Layout and colours |
| `script.js` | Light and dark mode |
| `media/` | Demo video |
| `docs/` | Screenshot for this README |

## Credits

The demo uses footage from the [OpenTTGames dataset](https://lab.osai.ai/) by Roman Voeikov, Nikolay Falaleev and Ruslan Baikulov, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). I added the tracking and the colour key. The clip in `media/` is shared under the same licence.
