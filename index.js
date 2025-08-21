// const cryptogrid=document.querySelector('.crypto-grid');
// const searchInput=document.querySelector('.search-box input');
// const refreshBtn=document.querySelector('.refresh-btn');
// const filterSelect=document.querySelector('.filter-options select');

// async function fetchCryptoData() {
//     try{
//         const response=await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd");
//         if(!response.ok)
//         {
//            throw new Error(`HTTP error! status: ${response.status}`);
//         }
     
//         const data= await response.json();
//        displayCrypto(data);


//     }
//     catch(error)
//     {
//         console.log("Error fetching crypto data: ", error);
//     }
// }

// // Render Crypto Cards
// function displayCrypto(data) {
//     cryptogrid.innerHTML="";

//      data.forEach(coin => {
//         const card = document.createElement("div");
//         card.classList.add("crypto-card");
//         card.innerHTML = `
//             <img src="${coin.image}" alt="${coin.name}" width="40">
//             <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
//             <p>💲 ${coin.current_price.toLocaleString()}</p>
//             <p class="${coin.price_change_percentage_24h >= 0 ? 'green' : 'red'}">
//                 ${coin.price_change_percentage_24h.toFixed(2)}%
//             </p>
//         `;
//         cryptogrid.appendChild(card);
//     });
// }


// // Action Listeners

// refreshBtn.addEventListener("click",fetchCryptoData);

// searchInput.addEventListener("input", async (e) =>
// {
//     const query = event.target.value.toLowerCase();

//     if(query)
//     {
//         const response = await fetch(`https://api.coingecko.com/api/v3/search?query=${query}`);
//        const data = await response.json();
//         cryptogrid.innerHTML = "";
//         data.coins.forEach(coin => {
//             const card = document.createElement("div");
//             card.classList.add("crypto-card");
//             card.innerHTML = `
//                 <img src="${coin.thumb}" alt="${coin.name}">
//                 <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
//             `;
//             cryptogrid.appendChild(card);
//         });
     
//     }
//     else
//     {
//         fetchCryptoData();
//     }
// });


// fetchCryptoData();


const cryptoGrid = document.querySelector('.crypto-grid');
const searchInput = document.querySelector('.search-box input');
const refreshBtn = document.querySelector('.refresh-btn');
const filterSelect = document.querySelector('.filter-options select');

let allCoins = [];

// Fetch crypto data
async function fetchCryptoData() {
  const url = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false";
  
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP Error! Status: ${response.status}`);

    const data = await response.json();
    allCoins = data; // store for filtering/search
    renderCoins(allCoins);

  } catch (error) {
    console.error("Error fetching crypto data:", error);
    cryptoGrid.innerHTML = `<p style="color:red;">Failed to load data. Please try again later.</p>`;
  }
}

// Render coins
function renderCoins(coins) {
  cryptoGrid.innerHTML = ""; // clear old data

  coins.forEach(coin => {
    const card = document.createElement("div");
    card.classList.add("crypto-card");
    card.innerHTML = `
      <img src="${coin.image}" alt="${coin.name}" width="40">
      <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
      <p>Price: $${coin.current_price.toLocaleString()}</p>
      <p>Market Cap: $${coin.market_cap.toLocaleString()}</p>
      <p style="color:${coin.price_change_percentage_24h >= 0 ? 'green':'red'};">
        24h: ${coin.price_change_percentage_24h.toFixed(2)}%
      </p>
    `;
    cryptoGrid.appendChild(card);
  });
}

// Search filter
searchInput.addEventListener("input", e => {
  const searchValue = e.target.value.toLowerCase();
  const filtered = allCoins.filter(coin =>
    coin.name.toLowerCase().includes(searchValue) ||
    coin.symbol.toLowerCase().includes(searchValue)
  );
  renderCoins(filtered);
});

// Sorting filter
filterSelect.addEventListener("change", e => {
  let sorted = [...allCoins];
  switch (e.target.value) {
    case "market_cap_desc":
      sorted.sort((a, b) => b.market_cap - a.market_cap);
      break;
    case "market_cap_asc":
      sorted.sort((a, b) => a.market_cap - b.market_cap);
      break;
    case "price_change_desc":
      sorted.sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h);
      break;
    case "price_change_asc":
      sorted.sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h);
      break;
  }
  renderCoins(sorted);
});

// Refresh button
refreshBtn.addEventListener("click", fetchCryptoData);

// Fetch once on page load
fetchCryptoData();
