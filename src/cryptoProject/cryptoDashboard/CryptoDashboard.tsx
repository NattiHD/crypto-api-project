import type {CryptoCoin} from "../types.ts";
import {useState, useEffect} from "react";
import axios from "axios";
import {API, messages, numbers} from "../constants.ts";
import CryptoCard from "../cryptoCard/CryptoCard.tsx";
import styles from "./cryptoDashboard.module.css"

const CryptoDashboard = () => {
    const [cryptos, setCryptos] = useState<CryptoCoin[]>([]); //מערך מטבעות
    const [isLoading, setIsLoading] = useState<boolean>(true); //ריענון
    const [errorMessage, setErrorMessage] = useState(""); //הודעת שגיאה


    //פונקציה א-סינכרונית לקריאת API, הוספת שדה לעלייה וירידה
    //והשוואה עם הנתונים הקודמים כדי לזהות על שינויים במטבע ולהציג אותם
    const fetchCryptos = async () => {
        setIsLoading(true);
        setErrorMessage('')

        try {
            const res = await axios.get(API.COINGECKO_API_URL)
            const data = res.data

            //בתוך עדכון המערך מוסיפים את השדה לנתונים החדשים
            // ובודקים על המערך הישן האם היו שינויים
            setCryptos(prevState =>{

                const updateCryptos: CryptoCoin[] = data.map((newCoin: CryptoCoin) => {
                    //עבור כל מטבע חדש מצא את המטבע הישן לפי ID
                    const oldCoin = prevState.find(c => c.id === newCoin.id);

                    let priceChangeStatus = null; //שדה השינוי עבור המטבע החדש
                    if (oldCoin){
                        //עדכן את שדה השינוי לפי השינויים בין המטבעות
                        if (newCoin.current_price > oldCoin.current_price) priceChangeStatus = "up"
                        else if (newCoin.current_price < oldCoin.current_price) priceChangeStatus = "down"
                    }

                    //החזר ל MAP את המטבע החדש בתוספת השדה המעודכן
                    return {...newCoin,
                        priceChangeStatus
                    };
                })
                //החזר ל SETCRYPTOS את כל מערך המטבעות החדשות הקיימות
                return updateCryptos;
            })

        } catch (e){
            console.error(e)
            setErrorMessage(messages.API_ERROR_MESSAGE)
        } finally { //בכל מצב בטל את הטעינה בזמן הצגת ההצלחה או הכישלון
            setIsLoading(false);
        }
    }

    //הפעלת הפונקציה בתוך USEEFFECT לצורך קריאה חוזרת בזמן קבוע
    useEffect(() => {
        fetchCryptos(); // הפעלה ראשונית
        //קריאה בכל פרק זמן קבוע
        const intervalID = setInterval(()=>{
            fetchCryptos()
        }, numbers.REFRESH_INTERVAL_MS)

        return () => clearInterval(intervalID)

    }, []);


    return (
        <div className={styles.cryptoDashboard}>
            <h1>Welcome To Crypto Changes Live</h1>
            {/*הצגת הנתונים ברינדור מותנה כפול*/}
            {/*כל עוד הטעינה פעילה - הצג אותה. אחרת - יש תנאי נוסף*/}
            {/*אם קרתה הודעת שגיאה - הצג אותה. אחרת - הצג נתונים*/}
            {isLoading ? (
                <h2>{messages.LOADING_MESSAGE}</h2>
            ): (errorMessage !== "" ? (
                <h2>{errorMessage}</h2>
            ):(
                <ul>
                    {cryptos.map((coin) => (
                        <CryptoCard key={coin.id} coin={coin} />
                    ))}
                </ul>
            ))}
            {/*העברתי את הצגת הנתוהים לקומפוננטה אחרת*/}
            {/*<ul>*/}
            {/*    {cryptos.map((c) => (*/}
            {/*
            {/*        // <li key={i}>*/}
            {/*        //     <h2>{c.name}</h2>*/}
            {/*        //     <ul>*/}
            {/*        //         <li>{c.id}</li>*/}
            {/*        //         <li>{c.current_price}</li>*/}
            {/*        //         <li>{c.symbol}</li>*/}
            {/*        //         <li>{c.priceChangeStatus === null? `NULL debug`: c.priceChangeStatus?.toString()}</li>*/}
            {/*        //     </ul>*/}
            {/*        // </li>*/}
            {/*    ))}*/}
            {/*</ul>*/}
            {/*)*/}

        </div>
    )

}

export default CryptoDashboard;