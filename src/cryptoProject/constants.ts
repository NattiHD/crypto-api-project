//דף הקבועים

//קבוע ההודעות
export const messages = {
    LOADING_MESSAGE: `Please wait for the request to load.... `,
    API_ERROR_MESSAGE: `Error loading crypto data. Please try again later.`
} as const

//קבוע API
export const API = {
    COINGECKO_API_URL: `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false`
} as const

//קבוע המספרים
export const numbers = {
    REFRESH_INTERVAL_MS : 30000,
    HIGHLIGHT_DURATION_MS: 2000,
} as const



