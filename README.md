# Virtual Dog Park

A dog encyclopedia and virtual pet website built for a first-year programming lab (AIE1101, Week 5 Lab 2). It uses only HTML, CSS and plain JavaScript. There is no framework, no backend and no external images.

## Features
- **Dog Encyclopedia:** Beagle, Golden Retriever and Poodle, each with a local illustration and short notes on size, personality and everyday care.
- **Adoption:** choose one breed and type a name (spaces at the start and end are removed; blank names are rejected; maximum 20 characters), then press **Adopt**.
- **Care:** **Feed** and **Play** each add 10 happiness.
- **Growth:** **Next Day** moves time forward. The growth stage is shown as text and with a growth bar and a dog picture that gets bigger.
- **Saved progress:** the dog comes back after a page refresh in the same browser.
- **Start Over:** asks for confirmation before deleting the saved dog.

## How to preview
1. Open the `virtual-dog-park` folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**. A local address such as `http://127.0.0.1:5500` opens.
   Keep using the same browser and address, because saved progress belongs to that browser and address. Avoid opening the file directly with a `file://` address.

## Growth and happiness rules
| Rule | Value |
|---|---|
| New dog | Day 1, Puppy, happiness 50 |
| Feed / Play | +10 happiness each click, maximum 100 |
| Next Day | +1 day and −5 happiness, minimum 0 |
| Growth stage | Day 1 = Puppy · Days 2–3 = Young Dog · Day 4 onward = Adult Dog |

## Where progress is saved
Progress is stored **locally in your browser** with `localStorage` under the key `virtualDogParkPetV1`. It holds one dog's name, breed, day and happiness. It is **not** stored in a GitHub account or any online account, and Git does not upload it. Another browser or computer starts with no dog.

## Manual testing checklist
- [ ] Three breed entries and three illustrations display with no broken images.
- [ ] An empty or spaces-only name is rejected with a message; a valid name can be adopted.
- [ ] A name containing `<` and `>` is shown as plain text, and the name box stops at 20 characters.
- [ ] Feed and Play raise happiness by 10 and stop at 100.
- [ ] Next Day: Day 2 shows Young Dog, Day 4 shows Adult Dog; happiness drops by 5 and never below 0.
- [ ] Refresh after Adopt, Feed, Play and Next Day restores the latest dog.
- [ ] Start Over → Cancel keeps the dog; Start Over → OK returns to the adoption form, and a refresh does not bring the old dog back.
- [ ] The page is usable on a narrow (phone-width) screen without sideways scrolling.

## Illustrations
The three SVG files in `assets/` are simple illustrations created for this project. They are not photographs of real dogs.
