// =====================================
// SULAN LANGUAGE ACADEMY PRICING ENGINE
// =====================================


async function getExchangeRates() {
  const cacheKey = "sulan_exchange_rates";
  let cached = null;

try {
  cached = localStorage.getItem(cacheKey);
} catch (error) {
  console.warn("Unable to access exchange-rate cache:", error);
}

  // Prepare manually maintained exchange rates
  const manualRates = Object.fromEntries(
    Object.entries(SULAN_PRICING.manualExchangeRates)
      .filter(([currency, rate]) =>
        typeof rate === "number" &&
        Number.isFinite(rate) &&
        rate > 0
      )
  );

  // Use cached rates if they are still valid
  if (cached) {
    try {
      const cachedData = JSON.parse(cached);

      const isValid =
        Date.now() - cachedData.timestamp <
        SULAN_PRICING.exchangeRates.cacheDuration;

      if (isValid) {
        return {
          ...cachedData.rates,
          ...manualRates
        };
      }
    } catch (error) {
      localStorage.removeItem(cacheKey);
    }
  }

  // Fetch fresh rates from Frankfurter
  const response = await fetch(
    "https://api.frankfurter.dev/v1/latest?base=EUR"
  );

  if (!response.ok) {
    throw new Error("Unable to retrieve exchange rates.");
  }

  const data = await response.json();

  const rates = {
    EUR: 1,
    ...data.rates,
    ...manualRates
  };

  // Cache the rates for 24 hours
  try {
  localStorage.setItem(
    cacheKey,
    JSON.stringify({
      timestamp: Date.now(),
      rates,
      rateDate: data.date
    })
  );
} catch (error) {
  console.warn("Unable to save exchange-rate cache:", error);
}

  return rates;
}



// =====================================
// DETERMINE THE VISITOR'S CURRENCY
// =====================================

function getSelectedCurrency(country) {
  return SULAN_PRICING.currencies[country] || null;
}


// =====================================
// CALCULATE PRICE PER LESSON
// =====================================

function calculateLessonPrice(country, currency, rates) {

  // Country-specific price takes priority
  if (
    Object.prototype.hasOwnProperty.call(
      SULAN_PRICING.regionalPrices,
      country
    )
  ) {
    return SULAN_PRICING.regionalPrices[country];
  }

  // Currency-wide price comes next
  if (
    Object.prototype.hasOwnProperty.call(
      SULAN_PRICING.currencyPrices,
      currency
    )
  ) {
    return SULAN_PRICING.currencyPrices[currency];
  }

  // Otherwise convert the EUR base price
  const basePrice = SULAN_PRICING.basePricePerLesson;

  if (basePrice === null || !rates[currency]) {
    return null;
  }

  return basePrice * rates[currency];
}


// =====================================
// CALCULATE FOUR-WEEK PACKAGE
// =====================================

function calculatePackagePrice(pricePerLesson, lessonsPerWeek) {

  if (pricePerLesson === null) {
    return null;
  }

  const totalLessons = Number(lessonsPerWeek) * 4;

  return pricePerLesson * totalLessons;
}


// =====================================
// FORMAT CURRENCY
// =====================================

function formatPrice(amount, currency) {

  if (amount === null) {
    return "Request a quote";
  }

  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: currency
  }).format(amount);
}