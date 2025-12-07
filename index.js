let country = [
  {
    name: `Germany`,
    population: "81,770,900",
    region: "Europe",
    capital: "Berlin",
    img: `./img/germany.svg`,
  },
  {
    name: `United States of America`,
    population: "323,947,000",
    region: "Americans",
    capital: "Washington, D.C.",
    img: `./img/usa.svg`,
  },
  {
    name: `Brazil`,
    population: "206,135,893",
    region: "Americans",
    capital: "Brasília",
    img: `./img/brazil.svg`,
  },
  {
    name: `Iceland`,
    population: "334,300",
    region: "Europe",
    capital: "Reykjavík",
    img: `./img/iceland.svg`,
  },
  {
    name: `Afghanistan`,
    population: "27,657,145",
    region: "Asia",
    capital: "Kabul",
    img: `./img/afganistan.svg`,
  },
  {
    name: `Åland Islands`,
    population: "28,285",
    region: "Europe",
    capital: "Mariehamn",
    img: `./img/aland.svg`,
  },
  {
    name: `Albania`,
    population: "2,886,026",
    region: "Europe",
    capital: "Tirana",
    img: `./img/albaniya.svg`,
  },
  {
    name: `Algeria`,
    population: "40,400,000",
    region: "Africa",
    capital: "Aleris",
    img: `./img/algeria.svg`,
  },
];

let darkMode = document.querySelector(`.dark-mode`);
let moonDark = document.querySelector(`.moon-dark`);
let moonLight = document.querySelector(`.moon-light`);
let main = document.querySelector(`#main`);
let input = document.querySelector("#search-input");

darkMode.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  moonDark.classList.toggle("dark-icon");
  moonLight.classList.toggle("light-icon");
});

function countryCreate(list) {
  main.innerHTML = "";
  list.map((item) => {
    main.innerHTML += `
      <div class="box">
        <img src="${item.img}" alt="" />
        <div class="dec-gr">
          <h2 class="name">${item.name}</h2>
          <div class="dec">
            <h3>Population: <span>${item.population}</span></h3>
            <h3>Region: <span>${item.region}</span></h3>
            <h3>Capital: <span>${item.capital}</span></h3>
          </div>
        </div>
      </div>`;
  });
}

countryCreate(country);

input.addEventListener("input", () => {
  let rezult = input.value.toLowerCase();

  let fltr = country.filter((item) => item.name.toLowerCase().includes(rezult));

  countryCreate(fltr);
});
