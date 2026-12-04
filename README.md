# Grammi's House

Grammi's kitchen, open all year: her famous holiday recipes and family stories, decorated
for every season. Built with [open.blog](https://github.com/journey-to-code-org/open.blog).

The idea: the kids and grandkids have all moved out, so the recipes they grew up on live
here. The site gets decorated for the season the way the real house does: something new up
every month of the year, with Thanksgiving and Christmas the biggest of all.

## For Grammi: writing and changing recipes

Everything is done in the editor in your web browser. You never have to touch a file.

1. Open the editor (`/admin`) and sign in with the temporary password. Choose your own password
   when asked; use it for future sign-ins. The first time, it walks you through getting started;
   you can skip any part and come back to it from the menu under your name.
2. **Posts** lists every recipe. Tap one to open it:
   - Under **Ingredients**, start each line with the amount (`2 cups flour`). That lets
     the family make half or double a recipe with one tap. **Add an ingredient** adds a line.
   - Under **Steps**, write times the way you'd say them (`bake for 45 minutes`). Readers
     get a timer button for each one. **Add a step** adds one.
3. **About this post** (under the recipe) holds servings, prep and cook time, and the photo.
4. **See how it looks** shows the recipe as the family will see it. The button beside it puts
   your changes on the site (**Update** on a recipe that's already published).
5. **Write something new** on Home starts a new recipe with everything ready to fill in.

**Recipes the family sends you** show up in **Posts** as drafts, tagged `from-the-family`, with the
sender's name on them ("By Aunt Linda", linked to their Instagram or other page if they gave one).
Open one, read it, change anything you like, and **Publish** it to put it on the site with their name.
Don't want it? Delete the draft; nothing of it was ever on the site. The sender's name is kept as
they wrote it (the editor calls it "frozen publication credits"); to put your own name on it instead,
choose another author under **About this post**.

**Recipes the family asks you for** show up in **Posts** too, as drafts tagged `requested` with
your usual empty Ingredients and Steps, and a line at the top: "Asked for by Jimmy", with what
they said ("the one with the crumble top from Easter"). When someone else asks for the same one
before you've published it, their name is added under the first ("Also asked for by Linda"). Write
it like any recipe and publish it; keep the "asked for" lines or delete them. The recipe is yours:
it has your name on it, not theirs.

**Changing the decorations:** open **Decorations**. The top says what's up today and when it changes.
- **Put (a look) up now** hangs a look today and hands back to your calendar afterwards.
- **What's hanging** takes one decoration down (the garland, the banner, the falling leaves) or
  puts it back, in any look. Each switch goes on your site straight away.
- **Your calendar**, with **Change by itself with the calendar** on: each season goes up and comes
  down on its own days. Tap a season to change its days, or **Add a season** for a new holiday.
- Switched off: pick what the site wears under **Every day**, and it stays up until you change it.

Then **Save**.

**Dressing up a recipe collection:** every collection (Thanksgiving, Christmas, or a new one) can
wear its own look, whatever month it is. Open the collection under **Collections**, pick its look,
then save it. The looks made for collections all start with "Series:" (Recipe box,
Family stories, Garden journal, Baking day, Letters to the grandkids, Sunday dinner).

**The countdown sign** under the garland counts down to whichever holiday comes next, all year,
by itself. Open **Front page**, then the sign, to change it:
- **Counting down to**: a holiday, or **A day of my own** for an anniversary, a birthday, a visit.
  Then fill in **Your day's name** ("our anniversary") and **Its date** from the calendar. For a day
  that comes every year, pick the very first one (the wedding day) and the sign says "the 41st!".
- **It only happens once** for a one-time day; **A line under it** for anything you want to add.
- **Looks like**: a hanging sign, or a calendar page with a big number.
- Want two? **Add a section** and pick **Countdown sign** again.

## For the family

- **Birthdays.** The family's birthdays are private, so they aren't on the site. Keep them in
  **Greeting cards** (under Family), where only you can see them, and send a birthday card from
  there. The **Birthday card** section still exists (**Add a section → Birthday card**), but
  anything you put in it, the birth date included, is public: anyone can read it on the site.
  Everyone's favorite dishes are in the **Birthday Favorites** collection (drafts until you write
  them).
- **The advent calendar** shows up on November 20: 24 doors, one to open each day from December 1.
  Behind a door is your post for that day if you've written one (date it that day and give it the
  tag `advent`), or something to do together ("Bake a batch of cookies and share half").
- **The Christmas tree** (Front page → Add a section → Christmas tree): hang ornaments wherever you
  like on a picture of the tree (tap one, then tap the tree; drag to move it), and choose what goes on
  top. Up to forty.
- **Gifts under the tree** (Add a section → Gifts under the tree; put it right after the tree and the boxes sit at its foot): the
  wrapped boxes people have left you, piled on the floor where each giver set theirs down (boxes can
  lean on each other, never cover one), and a form for leaving one. A gift is a note, or a card made right
  there (a design, words in the middle, a drawing, words placed anywhere, stickers you can drag, and up to two small photos), with a choice of wrapping paper and a bow. A name shows on
  a box only when the giver ticks it and you allow it in **Gifts**; what a gift says is never on the
  site. Open them in **Gifts** from midnight on Christmas morning. The form asks for the family
  password unless you switch on **Let anyone leave you a gift**. Nothing shows, and nobody can leave a gift, until you turn on **My tree is ready for gifts** in
  **Gifts**: decorate first, then open up. Gifts work on the site's Railway address, where the family
  service (below) serves the pages; on any other copy of the site the section stays hidden.
- **Write to Grammi.** A postcard on **The Fridge** page, under the fridge. Its button opens a
  short form: their note, their name, and their email address if they'd like you to write back. The
  note comes to your email; to answer, just reply. Your own address is never on the site: it's kept
  in the family service's settings (`OPENBLOG_NOTIFY_EMAIL`). Put your favorite notes on the same
  page: each note is a quote (the **"** button in the editor), with who it's from on the last line.
  (The postcard can go on the front page too: Front page → Add a section → Write to Grammi.)
- **Emails when something comes in.** Every ten minutes the family service looks for anything new:
  recipes and requests from the family, drawings for the fridge, notes on your recipes waiting to be
  approved. When there is, you get one short email saying what, with a link to each place in your
  editor. Nothing new, no email.
- **The fridge.** The Fridge page (`/the-fridge/`) has a real two-door fridge, freezer above and fridge below,
  with a box of 71 plastic letter magnets that everybody shares and drags around to spell things (nobody
  can add letters, so the vowels get shared). Your first four notes hang on the freezer door. A letter
  rocks very slowly while it's held, and stays at whatever angle it's let go at. The family can also **Draw
  Grammi a picture**; it waits for you in **Fridge** (under Family, beside Gifts): **Put it on the fridge**
  or **Not this one**, **Take it down** for one that's up, **Shuffle the letters**, which scatters every letter
  into a few random clumps on the fridge door, none touching, and **The door**, where you choose **Classic**
  (cream, or steel at night) or **Stainless steel**. Eight drawings hang at most; putting up another takes
  down the oldest. It works on the Railway address; elsewhere the page shows your notes as before.
- **Share a recipe with Grammi.** A recipe card on the front page (Front page → Add a section → Share a
  recipe with Grammi) opens a form with the same parts as Grammi's own recipes: a line about it, the
  story, course, servings and times, the ingredients and steps one at a time (a whole list can be
  pasted in), notes, and up to four photos, the first the cover. They add their name, and a link to
  their page only if they want one. Photos are redrawn before they're sent, so where and when they were
  taken isn't. Nothing is on the site until Grammi publishes it (above). The card's other button,
  **Ask Grammi for one**, asks her for one of her recipes: which one, a few words to help her remember
  it, and who's asking; it becomes a draft for her to write (above). It works on the Railway address;
  set `OPENBLOG_RECIPES_FAMILY_CODE` to ask for a family password.
- **Quizzes.** "How well do you know Grammi's kitchen?" is a draft with three questions to fill
  in. **Add knowledge check** in the editor makes more. Answers stay on the reader's own device.
- **Greeting cards.** Open **Greeting cards** (under Family) and add the people you send cards to:
  a name, an email address, and a birthday. **Write a card**, pick who it's for and which card
  (Birthday, Christmas, Thanksgiving, Easter, Valentine, Anniversary, Congratulations, Thinking of you,
  Just because), write your message (`{name}` becomes their first name, `{age}` how old they're turning)
  and pick the day. A birthday card for someone with a birthday on file fills in the day and goes out
  every year. **See the card** shows it as it will arrive; **Send me a test** sends it to you first.
  It goes out at the time you picked, even when your computer is off. The addresses are kept in the
  private database, never on the site.
- **Notes on recipes** (comments), greeting cards and gifts need somewhere to keep what people send:
  the family service, on Railway with her pages, and a free Brevo account to send the cards.
  Mikey runs `bash scripts/setup-family-service.sh` once; after that every recipe has notes at the
  bottom, and new ones wait for you in **Moderation inbox** until you approve them.

**Changing a look's colors in your own words:** open **Look**, then **Describe a new look**, and
describe it, like "Warm like my kitchen at Christmas, deep red and pine green, big easy-to-read
writing", or tap one of the ideas. Pick what to **Start from**: the new look keeps that look's
decorations (Christmas its lights and wreath, Thanksgiving its leaves) and changes the colors and
lettering. **Draft a look**, then **See it on your front page**. Say what to change ("a little
warmer"), give it a name, and **Save this look**. Saving doesn't change your site: **Put it up now**
hangs it today. The writing is always made dark or light enough to read easily.

**Asking for a different background.** In the same description, say what you'd like behind the
page: "blue gingham", "little hearts", "something like kitchen tiles", "a plain background". The
helper picks one of the house's wallpapers (gingham, plaid, ticking stripes, polka dots, kitchen or
subway tiles, scallops, waves, a garden trellis, and little hearts, stars, snowflakes, leaves, daisies,
teacups and more) and the editor draws it in the new look's own colours, faintly, for light and for
dark. Under the look it says what's behind the page. Ask "plainer" or "polka dots instead" to change it.

**Look** lets you make the writing bigger or smaller, or roomier, for the whole
site. The holiday colors come from the decorations, so that screen leaves them alone on purpose.

## How the decorating works

```
themes/
  grammis/        the house: handwritten brand (Caveat), Fraunces headings, and where
                  every decoration hangs (house.css)
  thanksgiving/   the harvest table: plaid tablecloth, a swag of leaves, wheat and little
                  pumpkins, "Give thanks" bunting, a pumpkin cluster, a mantel of gourds and
                  candles, and leaves that tumble down the home page
  christmas/      a pine garland with red bows, gold ornaments and bulbs that twinkle one
                  by one, a wreath, snow on the welcome card, a snowy village along the
                  bottom, and snowfall; a pine-night version in dark mode
  january/ ... october/   one for each month (below)
  christmas-toyshelf/     another Christmas: felt, stitches and old-fashioned toys on the shelf
  family-wall/    the fridge, for The Fridge page
  recipe-box/ family-stories/ garden-journal/ baking-day/ letters/ sunday-dinner/
                  looks for recipe collections (below)
```

`grammis` is the house. Each season `extends` it and changes only **tokens**: colours, the
holiday name (`season`), and five pictures from its `decor/` folder:

| Piece | Hangs | Thanksgiving | Christmas |
| --- | --- | --- | --- |
| `garland` | under the header | leaf-and-wheat swag | pine, bows, lights |
| `banner` | along the top of the welcome card | Give thanks bunting | snow drift |
| `corner` | on the welcome card's corner | pumpkins and gourds | wreath |
| `mantel` | along the top of the footer | gourds and candles | village in the snow |
| `pattern` | behind the page | plaid tablecloth | scattered snowflakes |

Each month and collection also has its own stylesheet and lettering, so they don't look like one
page in different colours: a frosted snow-day card in January, a doily in February, a tartan in March,
a gingham picnic in June, an Americana poster in July, a sunburst in August, a chalkboard in
September, a moonlit night in October; a typed index card for the recipe box, a black photo album
for family stories, airmail stationery for letters, blue-willow china for Sunday dinner.

The pictures are drawn in code by `scripts/draw_decorations.py` (Thanksgiving and Christmas) and
`scripts/draw_themes.py` (every other month, and the collection looks), and
`scripts/decorate.py` turns them into tokens. Decorating never means editing `house.css`. The wallpaper (`pattern`) comes in two: `decorate.py`
makes `decorPatternDark` from it (its colours lifted toward white, laid on faintly) unless the look
draws its own `decor/pattern-dark.svg`, and `house.css` hangs that one on a dark page.
`python3 scripts/wallpaper_sheet.py out.html` shows every look's wallpaper, light and dark, on one page.

**The wallpapers Grammi can describe** are in `themes/grammis/wallpapers.json`, made by
`scripts/draw_wallpapers.py`: each a tile drawn in one ink, `{ink}`. "Describe a new look" only lets
the writing helper choose one by its id; the editor fills in the look's accent and lays it on
(`docker/openblog-wallpapers.patch`), so nothing the helper writes ever becomes a picture.
Leaves, snow, petals and the rest of the weather (the `weather` token: `snow`, `hearts`, `clover`,
`petals`, `leaves`, `confetti` or `none`, drawn by `themes/grammis/weather.js`) hold still for anyone whose device asks for less motion,
and recipe pages stay quiet because people are cooking. Phones get the garland, sign and banner, but not the corner piece.

**The house decorates itself.** This is open.blog's `seasons` setting in `openblog.json`
(added in [open.blog#649](https://github.com/journey-to-code-org/open.blog/pull/649)), edited on
Studio's **Decorations** screen:

| Season | Up | Down | What's up | Weather |
| --- | --- | --- | --- | --- |
| January | Jan 7 | Jan 31 | snowflakes, mittens and a snowman; "Warm wishes" | snow |
| February | Feb 1 | Feb 29 | a string of hearts, love letters; "With love" | hearts |
| March | Mar 1 | Mar 31 | shamrocks and gold coins; "Lucky" | clovers |
| April | Apr 1 | Apr 30 | Easter eggs and tulips; "Happy Easter" | petals |
| May | May 1 | May 31 | daisies, tulips and potted flowers for Mother's Day; "In bloom" | petals |
| June | Jun 1 | Jun 30 | strawberries, jam jars and a berry pie; "Berry sweet" | |
| July | Jul 1 | Jul 31 | stars and a flag-bunting fan; "Happy 4th" | confetti |
| August | Aug 1 | Aug 31 | sunflowers and peaches; "Sunny days" | |
| September | Sep 1 | Sep 30 | apples, a bushel bowl and an apple pie; "Apple days" | leaves |
| October | Oct 1 | Oct 31 | a friendly pumpkin patch: jack-o'-lanterns, bats, candy corn; "Happy Halloween" | leaves |
| Thanksgiving | Nov 1 | Nov 30 | (above) | leaves |
| Christmas | Dec 1 | Jan 6 | (above) | snow |

Christmas comes first in the list because it runs over New Year: the first window that holds
today wins, so it keeps the house until January 7. Switch the calendar off and the site wears
`theme` all year (the plain `grammis` house, or any of these).

Every build checks today's date, and the site rebuilds every hour, so a new season shows up within an hour
of its start date. `openblog serve` redecorates by itself at midnight. Days are UTC, so the switch happens
around 7 or 8 pm the evening before on the East Coast.

grammishouse.com is built on Railway, not Pages, so the hourly build doesn't reach it. The `season` job in
`.github/workflows/pages.yml` checks the calendar each hour and, when the look has changed, commits
`.github/season-live.txt` and pushes; the push makes Railway rebuild. `publish.auto` is on, so Studio sends
each published change out as it's saved (drafts stay private). Test the calendar with `node --test scripts/season-check.test.mjs`.

**Each holiday keeps its own decorations.** Every recipe belongs to a holiday collection
(`content/series/thanksgiving.md`, `christmas.md`), and each collection names its theme. So in
December, the Thanksgiving recipes still have their autumn look while the rest of the house is up for Christmas.

**Looks for collections.** Six themes are made for collections that aren't a holiday. They hang a
ribbon under the header, a shelf along the footer and a pattern behind the page (no bunting or
corner piece: those only go on the home page's welcome card):

| Theme | Ribbon | Shelf |
| --- | --- | --- |
| `recipe-box` | red gingham with jam jars | jars, rolling pin, mixing bowl, pie |
| `family-stories` | old photographs pinned on a string | photos, a teacup, a letter |
| `garden-journal` | a vine of herbs and daisies with little pots | potted herbs |
| `baking-day` | a bakery awning with cupcakes | cupcakes and a birthday cake |
| `letters` | airmail stripes with envelopes | letters, a teacup, a photo |
| `sunday-dinner` | blue-and-white lace with teacups | blue-willow china, pie, cake |

### Adding a season (a birthday, a reunion, ...)

1. Describe it in `scripts/draw_themes.py`: colours for light and dark (they're nudged until
   they're easy to read), the motifs on its garland, the bunting's words, the corner cluster,
   the shelf and the pattern, and its weather. The motifs are in `scripts/decor_library.py`
   (hearts, eggs, apples, teacups, ...). Then run `python3 scripts/draw_themes.py <season>` and
   `python3 scripts/decorate.py <season>`. (Or copy a theme folder and draw `decor/` by hand:
   any of the five pieces; leave one out and it isn't hung.)
2. Run `python3 scripts/decor_pieces.py` so its decorations can be switched in **What's hanging**.
3. Add it under **Decorations › Your calendar** (or as a window under `seasons` in `openblog.json`).
4. Add `content/series/<season>.md` with `theme: <season>` for that holiday's recipes.
5. The countdown sign knows New Year's, Valentine's, St. Patrick's, Easter, Mother's and
   Father's Day, the Fourth of July, Labor Day, Halloween, Thanksgiving and Christmas. For another, teach `themes/grammis/components/holiday-countdown.zb` its date and add it to the sign's **Which holiday** choices in `theme.json` (see below).

## Components (Zubra)

`components/` holds web components written in [Zubra](https://github.com/zubra-js/zubra).
They are compiled to plain custom elements (no runtime, nothing to install) into the `grammis`
theme, which declares each one under `components` in its `theme.json`
([open.blog#651](https://github.com/journey-to-code-org/open.blog/pull/651)). Every season extends
`grammis`, so every season offers them.

**Grammi places them herself.** On **Front page → Add a section**, the theme's components are
listed after the built-in sections ("Countdown sign: a little hanging sign that counts the days until
a holiday"). The form comes from the settings the theme declares (for the sign, **Which holiday**:
whichever comes next, or one of eleven holidays). She can move, hide or delete it like any other section. The preview
shows the component's one-line fallback, because Studio's preview runs no scripts.

To add a component:

1. Write `themes/grammis/components/<name>.zb`, then compile its script and its styles:

   ```sh
   npx -p @zubra/compiler@5.8.0 zubra compile themes/grammis/components/<name>.zb \
     --emit element --output themes/grammis/components/<name>.js
   npx -p @zubra/compiler@5.8.0 zubra compile themes/grammis/components/<name>.zb \
     --emit css > themes/grammis/components/<name>.css
   ```
2. Declare it in `themes/grammis/theme.json` under `components`: a `label` and `description` in
   plain words, the `script`, the `source` (the `.zb`), a one-line `fallback`, and its settings
   (`text`, `choice`, `number` or `toggle`, each with a `label`). Add the `.css` to `stylesheets`.
3. `openblog check`. It now shows up in Studio's **Add a section**.

**Rendered ahead** ([open.blog#652](https://github.com/journey-to-code-org/open.blog/pull/652)): when the
`zubra` command is installed, `openblog build` puts each component's HTML into the page, so the sign is
there before its script runs, for readers without JavaScript, and in Studio's preview. The deploy workflow
installs it. Locally, run `npm i -g @zubra/compiler@5.8.0`, or set
`OPENBLOG_ZUBRA="npx -y @zubra/compiler@5.8.0"`. Without it, the sign still appears once its script runs.

Anything only the browser knows (like today's date) is left for the script. That's why the sign says
"Counting down to Christmas" first and then fills in the number of days.

`themes/grammis/zubra-bridge.css` maps open.blog's `--ob-*` tokens to the shadcn/ui variables
that [Zubra UI](https://github.com/zubra-js/zubra-ui) components read. That means any Zubra UI
component dropped in here follows the current season, in light and dark.

Studio sends out only `content`, `static`, `openblog.json`, `themes` and
`.github`, so commit changes to `components/` and `scripts/` with git.

## Sharing links

Pages use `static/images/grammis-house-social.png` as their default Open Graph and Twitter
preview image. A post's cover, or its first image when no cover is set, takes its place
and is shown at the top of the post. In Studio, **Remove the cover photo** writes `cover: false`,
so that post has no cover and a picture in the post stays in the post. An empty cover still uses
the first picture.

## The writing helper (for Describe a new look)

`openblog.json` already sets the provider (`knowledgeChecks`: Anthropic, `claude-sonnet-5-5`). The
key is never stored in the repository: set it where the editor runs.

```sh
export ANTHROPIC_API_KEY="..."     # or another provider; see open.blog's Admin guide, Optional question generation
openblog serve --admin
```

Grammi's description, the site's title and the name of the theme she starts from are sent to the
provider, and nothing else from the site. Without a key, **Describe a new look** says the writing helper isn't
turned on, and everything else works as before.

## Running it

```sh
cargo install --git https://github.com/journey-to-code-org/open.blog --rev 718c91393a72a2e282c2585a3ba7cfa763f7c410 openblog-cli
openblog serve --drafts           # http://localhost:8080/ (drafts included)
openblog user add grammi          # once, to create a login
openblog serve --admin            # editor at http://localhost:8080/admin
```

The editor Grammi uses runs on Railway (`Dockerfile.admin`). Its variables:

| Variable | What it does |
| --- | --- |
| `GITHUB_TOKEN` | Lets the editor send her changes to this repository (required) |
| `OPENBLOG_ADMIN_USER`, `OPENBLOG_ADMIN_PASSWORD` | Creates or migrates her login once with a temporary password; she chooses her own after signing in. The saved password survives service restarts |
| `ANTHROPIC_API_KEY` | Turns on the writing helper, so getting started never asks her for a key |
| `OPENBLOG_STUDIO_ONBOARDING` | `rehearse` to try getting started as her without keeping anything, then `on` (or unset: `openblog.json` says `on`) |
| `OPENBLOG_BEHIND_PROXY` | Secure sign-in cookies behind Railway's HTTPS; the entrypoint sets it to `1` unless you set it |
| `OPENBLOG_GREETINGS_ENDPOINT`, `OPENBLOG_GREETINGS_ADMIN_KEY` | Greeting cards: the family service's `…/api/greetings` and its key |
| `OPENBLOG_GIFTS_ENDPOINT`, `OPENBLOG_GIFTS_ADMIN_KEY` | Gifts: the family service's `…/api/gifts` and its key |
| `OPENBLOG_FRIDGE_ENDPOINT`, `OPENBLOG_FRIDGE_ADMIN_KEY` | The fridge: the family service's `…/api/fridge` and its key. Studio shows **Fridge** once both are right |
| `OPENBLOG_RECIPES_ENDPOINT`, `OPENBLOG_RECIPES_ADMIN_KEY` | Recipes from the family: the family service's `…/api/recipes` and its key. `docker/recipe-inbox.mjs` checks every minute and writes new ones into Posts as drafts |

On the first start after this change, an existing configured login is reset once to
`OPENBLOG_ADMIN_PASSWORD` and asked to choose a new password. Later starts do not reset it.
If she forgets it, run `openblog user passwd grammi --temporary-password` from a shell in the
editor's site checkout; the prompt shows what you type, so use a private terminal. Give her
that temporary password so she can choose another.
The admin image applies `docker/openblog-password-setup.patch`, `docker/openblog-gift-card.patch`, `docker/openblog-cover.patch`, `docker/openblog-family-recipes.patch`, `docker/openblog-wallpapers.patch`, and `docker/openblog-studio-fridge.patch` to its pinned open.blog revision.
The studio-fridge patch adds Studio's **Fridge** screen and its `fridge/…` routes, which reach the family service with `OPENBLOG_FRIDGE_ADMIN_KEY` and rebuild every drawing from checked strokes before Studio draws it.
The wallpapers patch adds one closed field, `wallpaper`, to a drafted look (ADR 0410's draft): `theme`, `none`, or an id from the site's `wallpapers.json`.
The family-recipes patch keeps a draft's `.credits.json`, and any photo under `static/images/family-recipes/` that no published post shows, out of what **Publish** sends to GitHub, so a recipe she hasn't approved (or deleted) never reaches the public repository.
The site image and the Pages workflow apply the cover patch too, so a removed cover stays off the published page.
Recheck the patches and password-setup tests when updating that revision.

### The site and the family service (`Dockerfile`, `family/`)

Her pages and the family service run as one Railway service, with a Railway Postgres in the same
project: no Netlify, no Supabase. `Dockerfile` builds the site with open.blog and starts
`family/server.js`, a Node server on Zubra:

- **Her pages**, at the root of the service's address (openblog.json's `url`); `/admin` goes to her editor
  (`OPENBLOG_ADMIN_URL`).
- **Gifts under the tree.** The gift form (`themes/grammis/components/gift-maker.zb`) has two
  `'use server'` functions, `look` and `leave`. `@zubra/actions` compiles them from the component when
  the server starts and serves them at `/_zb/action/gift-maker/…`; they call `family/gifts.js`. Studio's
  side is `/api/gifts/admin/…` (list, open, hide, settings). When the pile is tucked under the tree,
  the placement form previews that same decorated tree and the gifts together.
- **Greeting cards**, Studio's side at `/api/greetings/…` (`family/cards.js`); the cards that are due
  go out every hour through Brevo.
- **Notes to Grammi and her emails.** The postcard (`themes/grammis/components/family-mailbox.zb`) has two
  `'use server'` functions, `look` and `write`; they call `family/letters.js`, which keeps each note and
  emails it to `OPENBLOG_NOTIFY_EMAIL` through Brevo (reply-to the sender, when they gave an address).
  Every ten minutes it counts what came in since the last email across recipes, requests, drawings
  and pending notes on recipes, and sends one when there's anything; a note that didn't go out goes
  then. It uses the greeting cards' `BREVO_API_KEY` and `OPENBLOG_GREETINGS_FROM`.
- **The fridge** on The Fridge page (`/the-fridge/`). `themes/family-wall/fridge-loader.js` puts
  `themes/grammis/components/magnet-fridge.zb` on that page only; its `'use server'` functions (`look`,
  `move`, `draw`) call `family/fridge.js`. Where each magnet and drawing sits, and which door she chose, is kept in
  Postgres as percents of the door; a drawing is pen strokes checked by `family/lib/fridge.js`, never
  a picture file. Putting drawings up or down, shuffling and choosing the door happen only in Studio's **Fridge** screen
  (`docker/openblog-studio-fridge.patch`), through `/api/fridge/admin/…` with the fridge key, as Gifts does.
- **Recipes from the family.** The recipe form (`themes/grammis/components/recipe-share.zb`) has two
  `'use server'` functions, `look` and `share` (photos as files; a form post may be up to 4 MB). They call
  `family/recipes.js`, which checks a recipe with `family/lib/recipe-check.js`, takes the camera's notes out
  of each photo, and keeps it in Postgres. Her editor's side is `/api/recipes/admin/pending` and
  `/api/recipes/admin/<id>/delivered`: once the editor has written the draft, the service deletes its photos.
- **Notes on recipes**, page views and the moderation inbox at `/api/…` (`family/notes.js`), the
  addresses open.blog's pages and Studio already use.
- **The database** is set up when the server starts (`family/lib/migrate.js`).

The rules (what a gift or card may hold, when it opens or goes out, how the inbox decides) and the
database's SQL are open.blog's own, copied at the pinned revision into `family/vendor/openblog/`, so
the data stays the shape open.blog's tools read. After bumping `OPENBLOG_REV`, run
`sh family/scripts/vendor-openblog.sh` to copy them again. Never edit the copies.

`scripts/setup-family-service.sh` makes every key and prints the variables for this service and for
the editor. `https://<its domain>/health` answers which parts are on. Tests: `npm test` in `family/`
(set `FAMILY_TEST_DATABASE_URL` to a Postgres it may make a throwaway database on, for the end-to-end
run).

The site deploys to GitHub Pages on every push to `main` (Settings → Pages → Source: **GitHub
Actions**). The workflow pins the open.blog version (`OPENBLOG_REV`), so upgrades happen on purpose.

## Notes

- [`docs/open-blog-field-notes.md`](docs/open-blog-field-notes.md): what using open.blog as a
  real user turned up (bugs, friction, and what worked well).
- [`docs/spike-zubra-composer.md`](docs/spike-zubra-composer.md): the plan for Zubra, a
  component composer, and describing a theme in plain words.
