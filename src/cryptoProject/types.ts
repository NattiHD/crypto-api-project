//נתוני יבוא המטבע מ API
export type CryptoCoin = {
    id: string,
    symbol: string,
    name: string,
    image: string
    current_price: number,
    priceChangeStatus?: 'up' | 'down' | null ; //שדה שיוסף למטבע. אחראי על קביעה של עלייה וירידה
}

// הפרופ שיעבור לכרטיסיה - כולל מפתח שהו ה ID של המטבע
export type CryptoCardProps = {
    key: string,
    coin: CryptoCoin
}