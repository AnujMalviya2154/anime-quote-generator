const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 3000;
const QUOTE_API_URL = 'https://api.animechan.io/v1/quotes/random';
const DEFAULT_RETRY_DELAY = 60 * 1000;

let lastQuote = null;
let nextQuoteRequestAt = 0;

app.set('view engine', 'ejs');
app.use(express.static('public'));

async function fetchQuote() {
    if (lastQuote && Date.now() < nextQuoteRequestAt) {
        return lastQuote;
    }

    try {
        const response = await axios.get(QUOTE_API_URL, {
            timeout: 10000
        });
        const data = response.data?.data;

        if (!data || !data.content || !data.anime?.name || !data.character?.name) {
            throw new Error('Malformed API response');
        }

        const quoteData = {
            quote: data.content,
            anime: data.anime.name,
            character: data.character.name
        };

        lastQuote = quoteData;
        nextQuoteRequestAt = 0;
        return quoteData;
    } catch (error) {
        if (error.response?.status === 429 && lastQuote) {
            const retryAfter = Number(error.response.headers?.['retry-after']);
            const retryDelay = Number.isFinite(retryAfter) && retryAfter > 0
                ? retryAfter * 1000
                : DEFAULT_RETRY_DELAY;

            nextQuoteRequestAt = Date.now() + retryDelay;
            return lastQuote;
        }

        throw error;
    }
}

app.get('/', async (req, res) => {
    try {
        const quoteData = await fetchQuote();
        res.render('index.ejs', { quote: quoteData });
    } catch (error) {
        console.error('Error fetching quote:', error.message);
        const userMessage = error.code === 'ECONNABORTED'
            ? 'Request timed out. Please try again.'
            : 'Could not fetch anime quote. Please try again later.';
        res.status(502).render('error.ejs', { errorMsg: userMessage });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
