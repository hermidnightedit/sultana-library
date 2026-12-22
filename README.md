# Sultana Library

A small reading app (installable on the phone, works offline) for the written
summaries of the Sultana Baytul Qur'an Linnisaai Zoom lessons.

**Open the app:** https://hermidnightedit.github.io/sultana-library/

## Add a new summary

1. Open the folder for the series in `content/`:
   - `content/al-daa-wal-dawaa/` for the book lessons
   - `content/ayah-of-the-week/` for Tadabbur, Ayah of the week
2. Tap **Add file → Create new file**.
3. Name it like the others, for example `04-sehemu-ya-nne.md`
   (for Ayah of the week: `2027-01-05-al-baqarah-286.md`).
4. Copy the lines from `content/_TEMPLATE.md`, fill in the top part, and paste the summary under it.
5. Tap **Commit changes**.

In about a minute the app is updated, and readers see it marked **Mpya** the next time they open it.

### The top part of each file

```
---
number: 4                 (lesson number; leave out for Ayah of the week)
title: Sehemu ya Nne
subtitle: One short line shown in the list
date: 2027-01-05          (year-month-day; Ayah of the week is sorted by this)
---
```

### Formatting inside the summary (all optional)

| Start the line with | It becomes |
|---|---|
| `#` | a heading |
| `-` | a bullet point |
| `1.` | a numbered point |
| `>` | a highlighted key message |
| `*words*` | bold |

Lines written only in Arabic become a verse box automatically. Emojis at the
start of WhatsApp lines are removed so the page stays clean.

## Add a new series (another book)

Make a new folder in `content/`, copy `_collection.json` from another folder into it and change the title, Arabic title and description.

## Who can change the app

Only people with write access to this repository (Settings → Collaborators).
Readers only need the link.
