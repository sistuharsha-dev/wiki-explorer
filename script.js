const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");
const loading = document.getElementById("loading");

// When button clicked
searchBtn.addEventListener("click", searchWiki);

async function searchWiki(){

// get what user typed
const query = searchInput.value.trim();

// if empty
if(query === ""){
    alert("Please enter something");
    return;
}

// clear old results
resultsDiv.innerHTML = "";

// show loading
loading.classList.remove("hidden");

// Wikipedia API link
const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${query}&format=json&origin=*`;

// request to wikipedia
const response = await fetch(url);

// convert response to json
const data = await response.json();

// hide loading
loading.classList.add("hidden");

// show results
displayResults(data.query.search);

}

function displayResults(results){

// if no results
if(results.length === 0){
    resultsDiv.innerHTML = "<h2>No results found 😢</h2>";
    return;
}

results.forEach(item => {

    const title = item.title;
    const snippet = item.snippet;

    const pageUrl = `https://en.wikipedia.org/wiki/${title}`;

    // create card
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <h3>${title}</h3>
        <p>${snippet}...</p>
        <a href="${pageUrl}" target="_blank">Read More</a>
    `;

    resultsDiv.appendChild(card);
});

}
// When user presses a key inside input box
searchInput.addEventListener("keydown", function(event){

// check if the pressed key is ENTER
if(event.key === "Enter"){
    searchWiki();
}

});