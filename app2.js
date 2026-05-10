const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");
const countriesContainer = document.getElementById("countriesContainer");
const statusMessage = document.getElementById("statusMessage");

function displayCountries(countries) {
  countriesContainer.innerHTML = "";

  countries.forEach(country => {
    const card = document.createElement("div");
    card.className = "country-card";

    const capital = country.capital || "N/A";
    const region = country.region || "N/A";
    const population = country.population ? Number(country.population).toLocaleString() : "N/A";

    let languages = "N/A";
    if (country.languages && Array.isArray(country.languages) && country.languages.length > 0) {
      languages = country.languages.join(", ");
    }

    const flag = country.flag || "";

    card.innerHTML = `
      <img src="${flag}" alt="Flag of ${country.name}" class="country-flag">
      <h3>${country.name}</h3>
      <p><strong>Capital:</strong> ${capital}</p>
      <p><strong>Region:</strong> ${region}</p>
      <p><strong>Population:</strong> ${population}</p>
      <p><strong>Languages:</strong> ${languages}</p>
    `;

    countriesContainer.appendChild(card);
  });
}

async function searchCountries() {
  const query = countryInput.value.trim();

  if (query === "") {
    statusMessage.textContent = "Please enter a country name.";
    countriesContainer.innerHTML = "";
    return;
  }

  statusMessage.textContent = "Loading...";
  countriesContainer.innerHTML = "";

  try {
    const response = await fetch(`https://www.apicountries.com/name/${encodeURIComponent(query)}`);

    if (!response.ok) {
      throw new Error("No countries found.");
    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("No countries found.");
    }

    statusMessage.textContent = `${data.length} result(s) found.`;
    displayCountries(data);
  } catch (error) {
    statusMessage.textContent = "Unable to load country data. Please try another name.";
    countriesContainer.innerHTML = "";
    console.error("Country fetch error:", error);
  }
}

searchBtn.addEventListener("click", searchCountries);

countryInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchCountries();
  }
});