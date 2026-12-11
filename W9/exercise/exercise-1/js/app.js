const container2 = document.getElementById("container2");
const container3 = document.getElementById("container3");
const item3 = document.querySelector("#container1 .item:nth-child(3)");
const item4 = document.querySelector("#container2 .item:first-child");

container2.append(item3);
item4.remove();

const item10 = document.createElement("div");
item10.className = "item";
item10.textContent = "10";
container3.append(item10);

document.querySelectorAll(".container--blue .item").forEach((item) => {
  item.classList.add("item--red");
});
