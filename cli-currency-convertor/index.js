const baseUrl = "https://v6.exchangerate-api.com/v6/6bab45a9fe68376af863738f/latest/";
import axios from "axios";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function getExchangeRates(currency) {
  try {
    const response = await axios.get(`${baseUrl}${currency}`);
    return response.data.conversion_rates;
  } catch (error) {
    console.error("Error fetching exchange rates:");
    return [];
  }
}

const askCurrency = () => {
    rl.question("Enter the currency you want to convert from (e.g., USD): ", async (fromCurrency) => {
        const rates = await getExchangeRates(fromCurrency.toUpperCase());  
        if(rates.length === 0){
            console.log("Unable to fetch exchange rates. Please check your internet connection and try again.");
            askCurrency();
        } else {
             rl.question("Enter the currency you want to convert to (e.g., EUR): ", (toCurrency) => {
                if (rates && rates[toCurrency.toUpperCase()]) {
                    const rate = rates[toCurrency.toUpperCase()];
                    console.log(`Exchange rate from 1 ${fromCurrency.toUpperCase()} to ${toCurrency.toUpperCase()}: ${rate}`);
                } else {
                    console.log(`Unable to fetch exchange rate for ${toCurrency.toUpperCase()}. Please check the currency code and try again.`);
                }          
                rl.close();
            });
        }
    });
};
askCurrency();