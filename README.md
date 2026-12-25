# BOB Home Care website

The website at bobhomecare.com, in Arabic and English.

## How it is built

Every page is made by one script. Do not edit the `.html` files by hand: the next build replaces them.

```
node --no-warnings _source/build.mjs
```

| File in `_source/` | What it holds |
|---|---|
| `words.mjs` | The words of the home page, North Coast page and questions |
| `reviews.mjs` | Every review and score, with its source and month |
| `learn.mjs` | How we clean: steps, waiting times, short films, test |
| `shop.mjs` | Our shop and Client log in: item groups and account points |
| `client.html`, `client.json` | The new client page: the page, and its items and prices |
| `blog.mjs` | The six room guides |
| `site.css`, `site.js` | The look, the before and after slider, the films, the cookie choice |
| `build.mjs` | Puts the pages together |

The build also copies `site.css` to the price page project (`Homecare-Pricing-Page`), so both look the same.

## One job per page

- Home: who we are, our work, what people say, services and prices
- Reviews: all the reviews
- How we clean: the training page and the six room guides
- North Coast: only what is different there
- Questions: the answers
- Our shop: asks what the visitor needs and writes the WhatsApp message, until the online shop opens
- New client: ten answers, guest supplies with photos, the price, and the WhatsApp message
- Client log in: asks for an account by WhatsApp, until the client app opens
- Price calculator: prices only, in the other project

The branch `master` is what visitors see.
