const form = document.getElementById("form");
const stockPrice = document.getElementById("stock-price");
const stockChanges = document.getElementById("stock-changes");
const stockOpen = document.getElementById("stock-open");
const stockNameDisplay = document.getElementById("stock-name-display");
const stockHigh = document.getElementById("stock-high");
const stockLow = document.getElementById("stock-low");
const stockVolume = document.getElementById("stock-volume");
const stockSymbol = document.getElementById("stock-symbol");
const stockDetailsSection = document.getElementById("stock-details");
let loadingName = document.getElementById("loading-name");
const loader = document.querySelector(".loader-display");
const watchList = document.querySelector(".watchlist-list");
const watchListdisplay = document.querySelector(".watchlist-display");
const refreshButton = document.getElementById("refresh-button");
const updateSharesBtn = document.getElementById("update-shares-btn");
const sharesInput = document.getElementById("shares-input");
const currentHoldings = document.getElementById("current-holdings");
const positionValue = document.getElementById("shares-value");
const stocksOwned = document.getElementById("stocks-owned");
const stocksOwnedFooter = document.getElementById("stocks-owned-footer");
const portfolioValue = document.getElementById("portfolio-value");
const portfolioValueFooter = document.getElementById("portfolio-value-footer");

let sharesBtnClicked = false;
var portfolioNumericalValue = 0.0;
var totalSharesValue;
var price;
var changes;
var percentageChanges;
var openVar;
var high;
var low;
var volume;
let symbol;
let nameVar;
var holdings = 0;
var totalShares = 0;
var watchListItems = 0;
var watchListItemsCounter = 0;

const dropdown = document.getElementById("search-dropdown");
const stockInput = document.getElementById("stock-name");

async function showStockSelection(query) {
  if (!query) return;
  try {
    const url = `https://api.twelvedata.com/symbol_search?symbol=${encodeURIComponent(
      query
    )}&apikey=demo`;
    const res = await fetch(url);
    const data = await res.json();
    const matches = Array.isArray(data.data) ? data.data.slice(0, 10) : [];
    renderDropdown(matches);
  } catch (e) {
    renderDropdown([]);
    console.error(e);
  }
}

function renderDropdown(matches) {
  dropdown.innerHTML = "";
  if (!matches.length) {
    dropdown.innerHTML = `<div class="search-item"><span class="search-name">No matches found</span></div>`;
  } else {
    matches.forEach((item) => {
      const row = document.createElement("div");
      row.className = "search-item";
      row.dataset.symbol = item.symbol;
      row.innerHTML = `
        <div class="search-left">
          <div class="search-symbol">${item.symbol}</div>
          <div class="search-name">${item.instrument_name || ""}</div>
          <div class="search-meta">
            <span>${item.exchange || ""}</span>
            <span>${item.country || ""}</span>
            <span>${item.currency || "USD"}</span>
          </div>
        </div>
      `;
      dropdown.appendChild(row);
    });
  }
  dropdown.classList.remove("hidden");
}

function hideDropdown() {
  dropdown.classList.add("hidden");
  dropdown.innerHTML = "";
}

dropdown.addEventListener("click", (e) => {
  const row = e.target.closest(".search-item");
  if (!row || !row.dataset.symbol) return;
  stockInput.value = row.dataset.symbol;
  hideDropdown();
  form.requestSubmit();
});

document.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target) && e.target !== stockInput) hideDropdown();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideDropdown();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const stockName = document.getElementById("stock-name").value.trim();
  if (stockName.length > 0 && stockName.length < 4) {
    showStockSelection(stockName);
    return;
  }

  hideDropdown();
  const stockNameUppercase = stockName.toUpperCase();
  loadingName.innerHTML = stockNameUppercase;
  loader.style.display = "block";
  holdings = 0;
  totalShares = 0;
  positionValue.innerHTML = `$${totalShares.toFixed(2)}`;
  currentHoldings.innerHTML = `${holdings}`;
  sharesBtnClicked = false;

  async function fetchData() {
    const url = `https://api.twelvedata.com/quote?symbol=${stockNameUppercase}&apikey=demo`;
    try {
      const response = await fetch(url);

      const stock = await response.json();
      price = Number(parseFloat(stock.close).toFixed(2));
      changes = Number(parseFloat(stock.change).toFixed(2));
      percentageChanges = Number(parseFloat(stock.percent_change).toFixed(2));
      openVar = Number(parseFloat(stock.open).toFixed(2));
      high = Number(parseFloat(stock.high).toFixed(2));
      low = Number(parseFloat(stock.low).toFixed(2));
      volume = Number(stock.volume).toLocaleString("en-US");
      symbol = stock.symbol;
      nameVar = stock.name;
      sharesInput.value = "0";

      stockNameDisplay.innerHTML = `${nameVar}`;
      stockPrice.innerHTML = `$${price}`;
      stockChanges.innerHTML = `$${changes} &nbsp  (${percentageChanges})`;
      stockOpen.innerHTML = `$${openVar}`;
      stockHigh.innerHTML = `$${high}`;
      stockLow.innerHTML = `$${low}`;
      stockVolume.innerHTML = volume;
      stockSymbol.innerHTML = symbol;

      if (changes > 0) {
        stockChanges.style.color = "rgb(16, 185, 129)";
        stockChanges.innerHTML = `+$${changes} &nbsp  (+${percentageChanges}%)`;
      } else if (changes < 0) {
        stockChanges.style.color = "rgb(239, 68, 68)";
        stockChanges.innerHTML = `-$${changes} &nbsp  (-${percentageChanges}%)`;
      } else {
        stockChanges.style.color = "black";
      }

      console.log("everything works");
      stockDetailsSection.style.display = "block";
    } catch (error) {
      console.log(`Error caught: ${error}`);
    }
  }
  setTimeout(() => {
    fetchData();
    loader.style.display = "none";
  }, 2000);
});

function watchlistBtnClicked() {
  const newItem = document.createElement("li");
  const newDiv = document.createElement("div");
  const spanName = document.createElement("span");
  const spanSymbol = document.createElement("span");
  const spanPrice = document.createElement("span");
  const spanChange = document.createElement("span");
  const spanShares = document.createElement("span");
  const spanSharesValue = document.createElement("span");
  const deleteIcon = document.createElement("i");

  spanName.innerHTML = nameVar;
  spanSymbol.innerHTML = symbol;
  spanPrice.innerHTML = `$${price}`;

  newDiv.classList.add("watchlist-li-div");
  spanName.classList.add("span-name");
  spanSymbol.classList.add("span-symbol");
  spanPrice.classList.add("span-price");
  spanChange.classList.add("span-change");
  spanShares.classList.add("span-shares");
  spanSharesValue.classList.add("span-price", "shares-total");

  if (sharesBtnClicked) {
    deleteIcon.classList.add(
      "fa-solid",
      "fa-trash",
      "delete-btn",
      "shares-exist"
    );
  } else {
    deleteIcon.classList.add("fa-solid", "fa-trash", "delete-btn");
  }
  spanSharesValue.innerHTML = sharesBtnClicked
    ? `$${totalShares.toFixed(2)}`
    : "$0.00";
  portfolioValue.innerHTML = `$${portfolioNumericalValue.toFixed(2)}`;
  portfolioValueFooter.innerHTML = `$${portfolioNumericalValue.toFixed(2)}`;

  spanShares.innerHTML = sharesBtnClicked ? `${holdings} Shares` : "$0.00";

  if (changes > 0) {
    spanChange.style.color = "rgb(16, 185, 129)";
    spanChange.innerHTML = `+$${changes}   &nbsp (+${percentageChanges}%)`;
  } else if (changes < 0) {
    spanChange.style.color = "rgb(239, 68, 68)";
    spanChange.innerHTML = `-$${changes} &nbsp  (-${percentageChanges}%)`;
  } else {
    spanChange.style.color = "black";
    spanChange.innerHTML = `$${changes} &nbsp  (${percentageChanges})`;
  }

  newDiv.append(spanName, spanSymbol);
  //   deleteBtn.appendChild("deleteIcon");
  newItem.append(
    newDiv,
    spanPrice,
    spanChange,
    spanShares,
    spanSharesValue,
    deleteIcon
  );
  newItem.classList.add("watchlist-list-li");
  watchList.appendChild(newItem);
  watchList.style.display = "block";
  watchListdisplay.style.display = "none";
  watchListItems = sharesBtnClicked
    ? watchListItems + 1
    : (watchListItems = watchListItems);
  watchListItemsCounter += 1;
  stocksOwned.innerHTML = `${watchListItems}`;
  stocksOwnedFooter.innerHTML = `${watchListItems}`;
  sharesBtnClicked = false;
}
function refreshBtnClicked() {
  console.log("refresh Btn function clicked");
  form.requestSubmit();
}
function quickSearchClicked(element) {
  const stockName = document.getElementById("stock-name");
  stockName.value = element.textContent.trim();
  console.log("function called");
  form.requestSubmit();
}

function updateSharesClicked() {
  sharesBtnClicked = true;
  var shares = Number(sharesInput.value);
  holdings = shares;
  totalShares = price * holdings;
  portfolioNumericalValue += totalShares;
  positionValue.innerHTML = `$${totalShares.toFixed(2)}`;
  currentHoldings.innerHTML = `${holdings} Shares`;
}

watchList.addEventListener("click", function (event) {
  const toBeDeleted = event.target.closest(".watchlist-list-li");
  if (event.target.classList.contains("delete-btn")) {
    if (event.target.classList.contains("shares-exist")) {
      const totalSharesVar = toBeDeleted.querySelector(".shares-total");
      const raw = totalSharesVar.textContent; // "$2113.50"
      const totalSharesNum = parseFloat(raw.slice(1)); // 2113.5
      portfolioNumericalValue -= totalSharesNum;
      portfolioValue.innerHTML = `$${portfolioNumericalValue.toFixed(2)}`;
      portfolioValueFooter.innerHTML = `$${portfolioNumericalValue.toFixed(2)}`;

      watchListItems -= 1;
      stocksOwned.innerHTML = `${watchListItems}`;
      stocksOwnedFooter.innerHTML = `${watchListItems}`;
      toBeDeleted.remove();
      watchListItemsCounter -= 1;

      if (watchListItemsCounter == 0) {
        watchList.style.display = "none";
        watchListdisplay.style.display = "block";
      }
    } else {
      toBeDeleted.remove();
      watchListItemsCounter -= 1;

      if (watchListItemsCounter == 0) {
        watchList.style.display = "none";
        watchListdisplay.style.display = "block";
      }
    }
  }
});
