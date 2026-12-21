const apiKey = 'QlJq5xMlvJLnLQSnUNGr2wSeYrYngfeO';
let chart;

document.querySelector(".submit").addEventListener("click", (e) => {
  e.preventDefault();
  const symbol = document.getElementById("name").value.toUpperCase();
  const period = document.getElementById("year").value;
  const days = getDaysFromPeriod(period);
  if (symbol && days) {
    fetchAndRenderChart(symbol, days);
  }
});

function getDaysFromPeriod(period) {
  switch (period) {
    case "1 Month": return 30;
    case "1 Year": return 365;
    case "3 Year": return 365 * 3;
    case "5 Year": return 365 * 5;
    default: return 30;
  }
}


async function fetchAndRenderChart(symbol, days) {
  try {
    const baseURL = "https://financialmodelingprep.com/stable";
    symbol = symbol.trim().toUpperCase();

    // Fetch stock quote
    const quoteRes = await fetch(
      `${baseURL}/quote?symbol=${encodeURIComponent(symbol)}&apikey=${apiKey}`
    );

    if (!quoteRes.ok) {
      throw new Error(`Quote API Error: ${quoteRes.status}`);
    }

    const quoteData = await quoteRes.json();

    if (!Array.isArray(quoteData) || quoteData.length === 0) {
      alert("Invalid stock symbol or unavailable data.");
      return;
    }

    const companyName = quoteData[0].name;
    const latestPrice = quoteData[0].price;

    // Calculate date range
    const to = new Date();
    const from = new Date();

    from.setDate(from.getDate() - days);

    const fromDate = from.toISOString().split("T")[0];
    const toDate = to.toISOString().split("T")[0];

    // Fetch historical data
    const historyRes = await fetch(
      `${baseURL}/historical-price-eod/full?symbol=${encodeURIComponent(symbol)}&from=${fromDate}&to=${toDate}&apikey=${apiKey}`
    );

    if (!historyRes.ok) {
      throw new Error(`History API Error: ${historyRes.status}`);
    }

    const historyData = await historyRes.json();

    if (!Array.isArray(historyData) || historyData.length === 0) {
      alert("No historical data found.");
      return;
    }

    const historical = historyData.sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );

    const labels = historical.map(item => item.date);
    const prices = historical.map(item => item.close);

    document.getElementById("priceDisplay").textContent =
      `Stock: ${companyName} (${symbol}) | Latest Price: $${latestPrice.toFixed(2)}`;

    renderChart(symbol, labels, prices);

  } catch (err) {
    console.error(err);
    alert(err.message);
  }
}


function renderChart(symbol, labels, prices) {
  const ctx = document.getElementById("stockChart").getContext("2d");
  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: `${symbol} Stock Price`,
        data: prices,
        borderColor: "blue",
        backgroundColor: "rgba(0, 0, 255, 0.1)",
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true }
      },
      scales: {
        x: {
          title: { display: true, text: "Date" },
          grid: { display: false }
        },
        y: {
          title: { display: true, text: "Price (USD)" },
          grid: { display: false }
        }
      }
    }
  });
}

document.getElementById("downloadBtn").addEventListener("click", () => {
  if (!chart) {
    alert("No chart to download yet.");
    return;
  }
  const link = document.createElement("a");
  link.href = chart.toBase64Image();
  link.download = `${chart.data.datasets[0].label.replace(/ /g, "_")}.png`;
  link.click();
});

setInterval(() => {
  const symbol = document.getElementById("name").value.toUpperCase();
  const period = document.getElementById("year").value;
  if (symbol && period) {
    const days = getDaysFromPeriod(period);
    fetchAndRenderChart(symbol, days);
  }
}, 900000);