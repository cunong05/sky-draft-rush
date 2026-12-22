# Sky Draft Rush

A 45 second event mini game built for a Cloud9 booth. The coach calls a hero role, the player taps the matching original hero card, and every correct pick builds a streak across 16 original heroes. Five correct picks reach Level 2 with five cards, twelve reach the Grand Final with six cards, and each level up grants 5 seconds. Wrong picks burn 2 seconds. At full time the game awards a rank from Rookie to Grand Final MVP.

## Why it fits a booth

- One tap to start, no account, no download, no instructions wall
- A full game lasts 45 seconds, so a queue keeps moving
- Touch, mouse, and keyboard keys 1 to 6 all work
- Large type, high contrast, reduced motion support, live feedback for screen readers
- Original heroes, names, and artwork. No Riot Games content
- Best score and a top five local leaderboard are stored on the booth machine

## Run it

Open `index.html` in any modern browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Test

```bash
node test.js
```

## How it was built

Plain HTML, CSS, and JavaScript with zero dependencies, so a booth machine only needs a browser. Game logic is separated into pure functions (`makeRound`, `levelFor`, `pointsFor`, `rankFor`, `addToBoard`) that are unit tested in Node.

JetBrains tool step: open this folder in WebStorm or Rider, run `test.js` from the IDE, and commit the generated `.idea` folder as supporting evidence before submitting, as the official rules encourage. Do not claim a JetBrains workflow in the submission until that step has actually been done.

## Licence

MIT
