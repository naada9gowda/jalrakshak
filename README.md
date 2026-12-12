# JalRakshak (SDG 6: Clean Water and Sanitation)
AI-assisted unsafe water reporting and risk alerts.

## Run
Download the folder and open `index.html` in a browser. No installation or API key needed.
Run tests with `node test.js`.

## Features
- Report classification (Multinomial Naive Bayes, written in JavaScript)
- Urgency score with reasons, and safety advice
- Water quality check against IS 10500:2012 limits
- Area risk dashboard

## Files
`index.html` page, `style.css` design, `app.js` interface, `model.js` AI and rules, `data.js` example data, `test.js` tests

## Limitations
Prototype only. Trained and tested on small hand-written English examples. Data stays in one browser.
It does not replace laboratory testing, medical advice or the water authority.
