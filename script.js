const sections = document.querySelectorAll(".tab-content");
const itensTabs = document.querySelectorAll(".item-tab");

itensTabs[0].classList.add("active");
sections[0].classList.add("active");

function activateTab(index) {
  sections.forEach((item) => item.classList.remove("active"));
  sections[index].classList.add("active");
}

function itemTabSelected(index) {
  itensTabs.forEach((item) => item.classList.remove("active"));
  itensTabs[index].classList.add("active");
}

itensTabs.forEach((item, index) => {
  item.addEventListener("click", () => {
    activateTab(index);
    itemTabSelected(index);
  });
});
