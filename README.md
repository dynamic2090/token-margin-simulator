**Live demo (free, no signup): https://dynamic2090.github.io/token-margin-simulator/** — runs entirely in your browser.

# TokenMargin — AI API Cost & SaaS Margin Simulator

Use this free calculator to see how much of a subscription remains after text API costs and percentage-based payment fees. All amounts are in US dollars. The month is always 30 days.

## Start in 30 seconds

1. Extract the ZIP and open `index.html` in a modern browser. Keep `styles.css` and `app.js` beside it. No build, package manager, server, account or API key is needed.
2. Pick a model in the blue summary. Type a value or move a slider. The summary, bar chart and full comparison update immediately. Select a chart row or a model name in the table to change the summary.
3. Check **Net margin / user** and **Net margin %**. A negative result means that API costs and payment fees alone exceed the subscription price. A positive result still has to cover your other expenses.

For GitHub Pages, put the three runtime files together in the published directory, with `index.html` at its root. Relative paths work under a repository subdirectory. The README is optional at runtime.

## Controls and privacy

- **EN / KO / JA** switches the interface between English, Korean and Japanese. The first visit uses English and light mode. The moon or sun button changes the theme. Model names, dollar amounts, numeric formatting and exported data stay the same across languages.
- **Edit prices** opens all rates in USD per 1M text tokens. Change any cell directly. A blank cached rate uses the standard input price. An explicit zero makes cache reads free. **Add model** creates and selects a custom model. Names must be unique. A custom row has a remove button.
- **Reset** restores the seven scenario inputs. **Reset prices** restores the 11 preset rates and removes custom models after confirmation. Save a JSON copy first if you want to keep them.
- The chart initially shows seven models, always including the selection and a lowest-cost model. **Show all** expands it. Bars are linear from zero to the highest displayed cost. All lowest-cost ties are marked in the comparison. Sort the table with a column heading or the mobile sort control.
- Values can be typed beyond the initial slider ranges. MAU is a whole number. The other inputs and model prices accept up to six decimal places. Rates and prices are nonnegative. Hit rate and fee are between 0% and 100%. Use a decimal point.
- Keyboard users can Tab through controls, adjust sliders with arrow keys, press Enter or Space to activate buttons and close dialogs with Escape. On small screens, the margin below the inputs takes you back to the summary.
- The app has no accounts, cookies, analytics, remote fonts, tracking pixels, external scripts or API calls. All calculations run in the browser. Only the four Gumroad links navigate off-site, in a new tab when clicked. They contain no scenario values. Opening a hosted page loads its static files from that host.
- The only automatic persistent storage used by the app is browser `localStorage`. The keys are `tokenmargin:scenario:v1`, `tokenmargin:language` and `tokenmargin:theme`. Browser settings can block local storage, particularly for local files. In that case, the calculator works for the current session. Clear the site's stored data to remove saved preferences and inputs.
- **Copy share link** puts the scenario, selected model and all rates into a URL fragment beginning with `#tm=`. The fragment is decoded locally and is not sent as part of an HTTP request. It is readable, not encrypted. Anyone with the link can see the contents. Opening a valid link replaces the current scenario, while language and theme remain local. The first edit removes the old fragment from the address bar.
- A local `file:` link contains the file path and only works where the app is at that same path. To share with another device, use the hosted page's share link or pass a JSON file. Long links can be truncated by messaging apps.
- **Save as JSON** writes a local snapshot. **Load JSON** reads a snapshot from this calculator without uploading it. Invalid files leave the active scenario unchanged. The import limit is 250 KiB. Each scenario can include up to 100 custom models.

## What the numbers mean

All active users are assumed to pay the same monthly price and have the same average usage. Treat the cache hit rate as the fraction of input tokens actually billed as cache reads. Include any billable reasoning tokens in average output tokens.

| Quantity | Calculation |
| --- | --- |
| Monthly requests | active users × requests per user per day × 30 |
| Effective input rate | (1 − hit fraction) × input rate + hit fraction × cached rate |
| Monthly API cost | requests × (input tokens × effective input rate + output tokens × output rate) ÷ 1,000,000 |
| Monthly revenue | active users × monthly price |
| Payment fees | monthly revenue × fee fraction |
| Monthly net margin | revenue − payment fees − API cost |
| API cost / user | API cost for one user at the specified activity level |
| Net margin / user | monthly price × (1 − fee fraction) − API cost per user |
| Net margin % | monthly net margin ÷ gross monthly revenue × 100 |
| Break-even users | round up the current monthly API bill ÷ [monthly price × (1 − fee fraction)] |

**Break-even users** holds the current API volume fixed. It answers “How many paying users would cover this bill?” A count above MAU signals a loss even if every active user pays. It does not project the cost of extra activity from adding users. No fixed expenses are assumed. A zero bill needs 0 paying users. A positive bill with zero proceeds per subscription shows **Never**. Margin % shows **N/A** when revenue is zero. With zero MAU, the totals are zero and per-user figures describe a hypothetical single user.

The calculation keeps input precision through the break-even ceiling. Monetary results and percentages are rounded only for display. Components rounded separately can differ by one cent from a rounded total.

## Rate basis

**Reference check date: 2026-12-17.** These are editable, representative 2025–2026 public list prices for standard text traffic, including legacy models. An entry does not imply that the model is still offered. Rates are bundled with the app and never refreshed over the network.

| Provider | Model | Input $/1M | Output $/1M | Cached input $/1M |
| --- | --- | ---: | ---: | ---: |
| OpenAI | GPT-4o | 2.50 | 10.00 | 1.25 |
| OpenAI | GPT-4o mini | 0.15 | 0.60 | 0.075 |
| OpenAI | o3 | 2.00 | 8.00 | 0.50 |
| OpenAI | o1 | 15.00 | 60.00 | 7.50 |
| OpenAI | GPT-4.1 | 2.00 | 8.00 | 0.50 |
| OpenAI | GPT-4.1 mini | 0.40 | 1.60 | 0.10 |
| Anthropic | Claude 3.7 Sonnet | 3.00 | 15.00 | 0.30 |
| Anthropic | Claude 3.5 Sonnet | 3.00 | 15.00 | 0.30 |
| Anthropic | Claude 3.5 Haiku | 0.80 | 4.00 | 0.08 |
| Google | Gemini 2.5 Pro | 1.25 | 10.00 | 0.125 |
| Google | Gemini 2.5 Flash | 0.30 | 2.50 | 0.03 |

The Claude estimates use the standard global tier through 200K tokens. Gemini 2.5 Pro uses the tier through 200K input tokens. For longer Pro prompts, change the input, output and cached prices to $2.50, $15.00 and $0.25 if those match your rate card. There is no automatic tier switching. For a mix of tiers, use a weighted price or run separate scenarios.

Cache writes, retention charges, batch or priority pricing, free quotas, fixed payment fees, media, tool calls, taxes, infrastructure and other operating expenses are excluded. Check cache eligibility and pricing for your account and region.

### Provider references

These are documentation links in the README only. The calculator does not request them.

- OpenAI model pages — [GPT-4o](https://developers.openai.com/api/docs/models/gpt-4o), [GPT-4o mini](https://developers.openai.com/api/docs/models/gpt-4o-mini), [o3](https://developers.openai.com/api/docs/models/o3), [o1](https://developers.openai.com/api/docs/models/o1), [GPT-4.1](https://developers.openai.com/api/docs/models/gpt-4.1), [GPT-4.1 mini](https://developers.openai.com/api/docs/models/gpt-4.1-mini).
- Anthropic — [Anthropic List Prices, May 27, 2026, page 3](https://assets.claude.com/3684c2faafb97418665782cea0001f439f74b1d2.pdf#page=3), Claude API standard global rates and cache hits.
- Google Cloud — [Model Garden pricing](https://cloud.google.com/model-garden/pricing), Gemini 2.5 standard text and cached inputs.

## Three worked checks

Start with the default prices. For B, add a custom model named “No cache rate” with input $2, output $8 and **blank** cached input. These are example user-entered rates for the fallback check.

| Case | Model | MAU | Requests / user / day | Input / request | Output / request | Hit | Price | Fee |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A | GPT-4o | 500 | 10 | 1,500 | 500 | 30% | $29 | 3% |
| B | No cache rate | 100 | 4 | 1,000 | 250 | 80% | $12 | 5% |
| C | GPT-4o | 50 | 20 | 2,000 | 1,000 | 100% | $5 | 4% |

In the cost column, token volumes are in millions. The arithmetic below is unrounded.

| Case | Requests | API cost calculation | Revenue less fees and API cost | Break-even calculation |
| --- | ---: | --- | --- | --- |
| A | 150,000 | 157.5 × 2.50 + 67.5 × 1.25 + 75 × 10 = $1,228.125 | $14,500 − $435 − $1,228.125 = $12,836.875 | ceil(1,228.125 ÷ 28.13) = 44 |
| B | 12,000 | (2.4 + 9.6) × 2 + 3 × 8 = $48 | $1,200 − $60 − $48 = $1,092 | ceil(48 ÷ 11.40) = 5 |
| C | 30,000 | 60 × 1.25 + 30 × 10 = $375 | $250 − $10 − $375 = −$135 | ceil(375 ÷ 4.80) = 79 |

Expected comparison rows at display precision

| Case | Monthly API | API / user | Net / user | Net % | Revenue | Monthly net | Break-even users |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A | $1,228.13 | $2.46 | $25.67 | 88.53% | $14,500.00 | $12,836.88 | 44 |
| B | $48.00 | $0.48 | $10.92 | 91.00% | $1,200.00 | $1,092.00 | 5 |
| C | $375.00 | $7.50 | −$2.70 | −54.00% | $250.00 | −$135.00 | 79 |

Prices are editable estimates — verify against your provider's latest rate card.

Results are planning estimates, not financial advice.

## License

Copyright © 2026 Scale & Leaf Press. The calculator is free to use for personal and commercial planning. You may use and share your own scenarios, numerical results and reports. The publisher retains the rights to the app source, design and branding. Redistribution or resale of the app itself is reserved to the publisher. Third-party names and marks belong to their respective owners.
