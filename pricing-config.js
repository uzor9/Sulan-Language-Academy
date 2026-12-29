
const SULAN_PRICING = {
  // Standard international lesson price
  baseCurrency: "EUR",
  basePricePerLesson: 12,

  // Exchange-rate settings
  exchangeRates: {
    provider: "Frankfurter",
    baseCurrency: "EUR",
    cacheDuration: 24 * 60 * 60 * 1000
  },

  // Country-to-currency mapping
  currencies: {
    Nigeria: "NGN",
    "United States": "USD",
    "United Kingdom": "GBP",
    France: "EUR",
    Germany: "EUR",
    Switzerland: "CHF",
    Brazil: "BRL",
    Portugal: "EUR",
    Canada: "CAD",
    Belgium: "EUR",
    Spain: "EUR",
    China: "CNY",
    Angola: "AOA",
    Mozambique: "MZN",
    Panama: "USD",
  },

  // Manual lesson prices for specific countries
  regionalPrices: {
  Nigeria: 10000,
  Angola: 7000,
  Mozambique: 600,
  Panama: 11,
},

  // Manual lesson prices for specific currencies
  currencyPrices: {},

  // Manual EUR-to-currency exchange rates
  // Add rates here for currencies Frankfurter does not support
  manualExchangeRates: {
    NGN: null,
    AOA: null,
    MZN: null
  }
};
