import { useEffect,useState } from "react";
// API 'https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json'
//USD base currency = https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json
// INR base currency = https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.json
// USD to INR = https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd/inr.json


function useCurrencyInfo(currency) {

    const [data, setData] = useState({});

    useEffect(() => {

        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((resp) => resp.json())
        .then((resp) => setData(resp[currency]));

    }, [currency]);

    return data;
}

export default useCurrencyInfo;