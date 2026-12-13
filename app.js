// Find one group by its id, such as "food".
function findGroup(groupId) {
  for (var i = 0; i < groups.length; i++) {
    if (groups[i].id === groupId) {
      return groups[i];
    }
  }
}

// Yahoo's lookup name. Some countries need an extra code after the ticker.
var quoteSymbols = {
  "KO": "KO",
  "600519": "600519.SS",
  "NESN": "NESN.SW",
  "PEP": "PEP",
  "ABI": "ABI.BR",
  "MNST": "MNST",
  "MDLZ": "MDLZ",
  "9633": "9633.HK",
  "DGE": "DGE.L",
  "CCEP": "CCEP",
  "DHI": "DHI",
  "LEN": "LEN",
  "PHM": "PHM",
  "NVR": "NVR",
  "1925": "1925.T",
  "1928": "1928.T",
  "TOL": "TOL",
  "BTRW": "BTRW.L",
  "PSN": "PSN.L",
  "TW": "TW.L"
};

// So an old reply cannot draw on a list the user already left.
var quoteRequest = 0;

// Draw one company's rank, name, ticker, country, short line, and price spot.
function makeCompanyItem(company) {
  var item = document.createElement("li");

  var rank = document.createElement("span");
  rank.className = "rank";
  rank.textContent = company.rank;

  var name = document.createElement("p");
  name.className = "name";
  name.textContent = company.name;

  var meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = company.ticker + " · " + company.country;

  var about = document.createElement("p");
  about.className = "about";
  about.textContent = company.about;

  item.appendChild(rank);
  item.appendChild(name);
  item.appendChild(meta);
  item.appendChild(about);

  // Test companies have no real ticker here, so they get no graph.
  if (quoteSymbols[company.ticker]) {
    var quote = document.createElement("div");
    quote.className = "quote loading";
    quote.textContent = "…";
    item.appendChild(quote);
  }

  return item;
}

// How many NT$ one unit of that money is worth. Filled in from live rates.
var ntdPer = {};
var ratesReady = false;
var waitingQuotes = [];

// Yahoo's name for each "1 of this money = ? NT$" rate.
var ratePairs = [
  { code: "USD", symbol: "USDTWD=X" },
  { code: "EUR", symbol: "EURTWD=X" },
  { code: "CHF", symbol: "CHFTWD=X" },
  { code: "CNY", symbol: "CNYTWD=X" },
  { code: "HKD", symbol: "HKDTWD=X" },
  { code: "GBP", symbol: "GBPTWD=X" },
  { code: "JPY", symbol: "JPYTWD=X" }
];

// Change dollars, euros, and the rest into NT$.
function toNtd(amount, currency) {
  var value = amount;
  var code = currency;

  // London quotes Diageo in pence. Turn those into pounds first.
  if (currency === "GBp") {
    value = amount / 100;
    code = "GBP";
  }

  if (!ntdPer[code]) return null;
  return value * ntdPer[code];
}

// Turn an NT$ amount into text, like NT$3,198.67.
function formatNtd(amount) {
  var fixed = Math.abs(amount).toFixed(2);
  var bits = fixed.split(".");
  var whole = bits[0];
  var grouped = "";

  for (var i = 0; i < whole.length; i++) {
    if (i > 0 && (whole.length - i) % 3 === 0) grouped += ",";
    grouped += whole.charAt(i);
  }

  return "NT$" + grouped + "." + bits[1];
}

// +0.74% when up, -2.01% when down.
function formatChange(pct) {
  var text = Math.abs(pct).toFixed(2) + "%";
  if (pct > 0) text = "+" + text;
  if (pct < 0) text = "-" + text;
  return text;
}

// +NT$22.74 when up, -NT$28.67 when down.
function formatSignedNtd(amount) {
  var text = formatNtd(amount);
  if (amount > 0) text = "+" + text;
  if (amount < 0) text = "-" + text;
  return text;
}

// Left is the oldest price. Right is the newest price.
function makeHistoryChart(prices) {
  var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "history");
  svg.setAttribute("viewBox", "0 0 100 36");
  svg.setAttribute("aria-hidden", "true");

  var min = prices[0];
  var max = prices[0];
  for (var i = 1; i < prices.length; i++) {
    if (prices[i] < min) min = prices[i];
    if (prices[i] > max) max = prices[i];
  }

  var span = max - min;
  if (span === 0) span = 1;

  var coords = [];
  for (var j = 0; j < prices.length; j++) {
    var x = (j / (prices.length - 1)) * 100;
    var y = 32 - ((prices[j] - min) / span) * 28;
    coords.push(x.toFixed(2) + "," + y.toFixed(2));
  }

  // Soft fill under the line so it reads as a graph.
  var area = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
  area.setAttribute("points", coords.join(" ") + " 100,36 0,36");
  area.setAttribute("fill", "currentColor");
  area.setAttribute("opacity", "0.15");
  svg.appendChild(area);

  var line = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
  line.setAttribute("points", coords.join(" "));
  line.setAttribute("fill", "none");
  line.setAttribute("stroke", "currentColor");
  line.setAttribute("stroke-width", "2");
  line.setAttribute("vector-effect", "non-scaling-stroke");
  line.setAttribute("stroke-linecap", "round");
  line.setAttribute("stroke-linejoin", "round");
  svg.appendChild(line);
  return svg;
}

// Paint the long graph, and today's up or down number in green or red.
function fillQuote(slot, company, result, requestId) {
  // Wait until the NT$ rates are here, then draw.
  if (!ratesReady) {
    waitingQuotes.push({
      slot: slot,
      company: company,
      result: result,
      requestId: requestId
    });
    return;
  }

  var meta = result.meta;
  var price = meta.regularMarketPrice;
  var change = meta.fulldayChange;
  var pct = meta.fulldayChangePercent;
  var raw = result.indicators.quote[0].close;
  var times = result.timestamp;
  var prices = [];
  var usedTimes = [];

  for (var i = 0; i < raw.length; i++) {
    if (raw[i] !== null && raw[i] !== undefined) {
      prices.push(raw[i]);
      if (times) usedTimes.push(times[i]);
    }
  }

  if (change === undefined || change === null) change = 0;
  if (pct === undefined || pct === null) pct = 0;

  if (prices.length < 2 || price === undefined || price === null) {
    slot.className = "quote flat";
    slot.textContent = "No live price";
    return;
  }

  var direction = "flat";
  if (change > 0) direction = "up";
  if (change < 0) direction = "down";

  slot.className = "quote " + direction;
  slot.textContent = "";
  var ntdPrice = toNtd(price, meta.currency);
  var ntdChange = toNtd(change, meta.currency);
  if (ntdPrice === null || ntdChange === null) {
    slot.className = "quote flat";
    slot.textContent = "No live price";
    return;
  }

  slot.setAttribute(
    "aria-label",
    company.name + " is " + direction + " " + formatSignedNtd(ntdChange) + " today"
  );

  var numbers = document.createElement("div");
  numbers.className = "quote-numbers";

  var priceEl = document.createElement("p");
  priceEl.className = "price";
  priceEl.textContent = formatNtd(ntdPrice);

  var changeEl = document.createElement("p");
  changeEl.className = "change";
  changeEl.textContent = formatSignedNtd(ntdChange) + " (" + formatChange(pct) + ") today";

  numbers.appendChild(priceEl);
  numbers.appendChild(changeEl);
  slot.appendChild(numbers);

  slot.appendChild(makeHistoryChart(prices));

  if (usedTimes.length > 1) {
    var ends = document.createElement("p");
    ends.className = "chart-ends";
    var startYear = new Date(usedTimes[0] * 1000).getFullYear();
    ends.textContent = startYear + "  →  now";
    slot.appendChild(ends);
  }
}

// Ask the helper in server.py for the price history, then draw it.
function loadQuote(company, slot, requestId) {
  var symbol = quoteSymbols[company.ticker];
  var url = "/api/chart?symbol=" + encodeURIComponent(symbol);

  fetch(url)
    .then(function (response) {
      if (!response.ok) throw new Error("no chart");
      return response.json();
    })
    .then(function (data) {
      if (requestId !== quoteRequest) return;
      var result = data.chart && data.chart.result && data.chart.result[0];
      if (!result) throw new Error("empty chart");
      fillQuote(slot, company, result, requestId);
    })
    .catch(function () {
      if (requestId !== quoteRequest) return;
      slot.className = "quote flat";
      slot.textContent = "No live price";
    });
}

// Show the companies for the button that was clicked.
function showGroup(groupId) {
  var group = findGroup(groupId);
  var list = document.getElementById("company-list");
  var title = document.getElementById("list-title");
  var buttons = document.querySelectorAll(".group-button");

  // AI uses the same word twice, so show it once.
  if (group.label === group.english) {
    title.textContent = group.label;
  } else {
    title.textContent = group.label + " " + group.english;
  }
  list.innerHTML = "";
  quoteRequest = quoteRequest + 1;
  var requestId = quoteRequest;

  for (var i = 0; i < group.companies.length; i++) {
    var item = makeCompanyItem(group.companies[i]);
    list.appendChild(item);
    var slot = item.querySelector(".quote");
    if (slot) loadQuote(group.companies[i], slot, requestId);
  }

  // Mark the selected button so it looks different.
  for (var j = 0; j < buttons.length; j++) {
    var selected = buttons[j].getAttribute("data-group") === groupId;
    buttons[j].classList.toggle("is-selected", selected);
    buttons[j].setAttribute("aria-pressed", selected ? "true" : "false");
  }

  // Open the box and start at the top, so no page scroll is needed.
  var popup = document.getElementById("popup");
  var card = document.querySelector(".popup-card");
  popup.hidden = false;
  popup.scrollTop = 0;
  card.scrollTop = 0;
}

// Hide the box. The buttons stay on the page.
function closePopup() {
  document.getElementById("popup").hidden = true;
}

// Listen for clicks, then open on 食 Food.
var groupButtons = document.querySelectorAll(".group-button");

for (var i = 0; i < groupButtons.length; i++) {
  groupButtons[i].addEventListener("click", function (event) {
    showGroup(event.currentTarget.getAttribute("data-group"));
  });
}

document.getElementById("popup-close").addEventListener("click", closePopup);

// A click on the dark area, outside the box, also closes it.
document.getElementById("popup").addEventListener("click", function (event) {
  if (event.target.id === "popup") closePopup();
});

// The Escape key closes the open list.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closePopup();
});

// Look up today's NT$ rates, then draw any prices that were waiting.
function loadNtdRates() {
  var left = ratePairs.length;

  for (var i = 0; i < ratePairs.length; i++) {
    (function (pair) {
      fetch("/api/chart?symbol=" + encodeURIComponent(pair.symbol))
        .then(function (response) {
          if (!response.ok) throw new Error("no rate");
          return response.json();
        })
        .then(function (data) {
          var result = data.chart && data.chart.result && data.chart.result[0];
          var rate = result && result.meta && result.meta.regularMarketPrice;
          if (rate) ntdPer[pair.code] = rate;
        })
        .catch(function () {})
        .then(function () {
          left = left - 1;
          if (left > 0) return;
          ratesReady = true;
          var jobs = waitingQuotes;
          waitingQuotes = [];
          for (var j = 0; j < jobs.length; j++) {
            if (jobs[j].requestId !== quoteRequest) continue;
            fillQuote(jobs[j].slot, jobs[j].company, jobs[j].result, jobs[j].requestId);
          }
        });
    })(ratePairs[i]);
  }
}

loadNtdRates();
showGroup("food");
