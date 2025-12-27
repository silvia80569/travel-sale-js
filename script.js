import { barcelona, rome, paris, london } from "./cities.js";

// Get the elements of the DOM
let links = document.querySelectorAll("a");
let titleElement = document.getElementById("title");
let subtitleElement = document.getElementById("subtitle");
let paragraphElement = document.getElementById("paragraph");
let priceElement = document.getElementById('price');

// Add a CLICK event to each links
links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    //Remove the active class
    links.forEach((l) => l.classList.remove("active"));

    //Add the active class
    link.classList.add("active");

    //Get content according to the linck
    let content = getContent(link.textContent);

    //display content in the DOM
    titleElement.innerHTML = content.title;
    subtitleElement.innerHTML = content.subtitle;
    paragraphElement.innerHTML = content.paragraph;
    priceElement.innerHTML = content.price;

  });
});

// Get content from cities.js
function getContent(city) {
  let content = {
    Barcelona: barcelona,
    Rome: rome,
    Paris: paris,
    London: london,
  };
  return content[city];
}
