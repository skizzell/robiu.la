# robiu.la

Source for [robiu.la](https://robiu.la), Rob Iula's personal site. Plain HTML and CSS, no build step, published with GitHub Pages from the `main` branch.

- `index.html` is the home page. `articles/` holds the writing. `404.html` is what a dead link shows.
- `assets/site.css` has every style. `assets/site.js` plays the stamp animations, flies the bird between the `.perch` marks, moves the wires and opens the letter in the visitor's mail app. The site works without it, and holds still for people who ask for less motion.
- `design/stamps.js` draws the stamps and `node design/build.js` prints them to `assets/stamps/` (needs Playwright). The same command prints the moving copies (`live.js`), the mailbox picture, the share images in `assets/img/og*.jpg`, the X and LinkedIn art in `assets/social/`, and the icon. Add a name, such as `share`, to print only that part.
- Fonts are Truculenta (Omnibus-Type) and Familjen Grotesk, both under the SIL Open Font License. `design/serif-i.py` gives the capital I its serifs, so Iula is easy to read.
- `CNAME` keeps the custom domain, `.nojekyll` tells Pages to serve files as they are.
- `contact.html` and the long article file under `articles/` forward old Squarespace links to their new pages.
- `vercel.json` is only used if the site ever moves to Vercel.
