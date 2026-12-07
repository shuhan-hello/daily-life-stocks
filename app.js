// Find one group by its id, such as "food".
function findGroup(groupId) {
  for (var i = 0; i < groups.length; i++) {
    if (groups[i].id === groupId) {
      return groups[i];
    }
  }
}

// Draw one company's rank, name, ticker, country, and short line.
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
  return item;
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

  for (var i = 0; i < group.companies.length; i++) {
    list.appendChild(makeCompanyItem(group.companies[i]));
  }

  // Mark the selected button so it looks different.
  for (var j = 0; j < buttons.length; j++) {
    var selected = buttons[j].getAttribute("data-group") === groupId;
    buttons[j].classList.toggle("is-selected", selected);
    buttons[j].setAttribute("aria-pressed", selected ? "true" : "false");
  }
}

// Listen for clicks, then open on 食 Food.
var groupButtons = document.querySelectorAll(".group-button");

for (var i = 0; i < groupButtons.length; i++) {
  groupButtons[i].addEventListener("click", function (event) {
    showGroup(event.currentTarget.getAttribute("data-group"));
  });
}

showGroup("food");
