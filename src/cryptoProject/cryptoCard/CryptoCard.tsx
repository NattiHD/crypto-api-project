import type {CryptoCardProps} from "../types.ts";
import styels from "./CryptoCard.module.css"
// קומפוננטת כרטיס המטבע
//מקבלת נתוני מטבע יחיד
// מדפיסה אותו מעוצב
const CryptoCard = ({coin}: CryptoCardProps) => {

    const priceStyle =
        coin.priceChangeStatus === "up"? {color: "green", fontWeight: "bold"}:
            coin.priceChangeStatus === "down"? {color: "red", fontWeight: "bold"}:
                {color: "blue"};



    return (
        <div className={styels.cryptoCard}>
            <img src={coin.image}/>
            <h2>{coin.name}</h2>
            <h3 style={priceStyle}
                // style={coin.priceChangeStatus === "up" ?
                //     {color: "green", fontWeight: "bold"}:
                //     {color: "red", fontWeight: "bold"}}

            >{coin.current_price.toFixed(2)}$</h3>

        </div>
    )

}
export default CryptoCard;