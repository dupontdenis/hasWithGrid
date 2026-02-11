const slider = document.querySelector("#slider");
const elements = document.querySelector(".gallery");

slider.addEventListener("input", (event) => {
  elements.innerHTML = ``;
  let newHTML = ``;
  for (let i = 0; i < event.target.value; i++) {
    newHTML += `<img src="https://picsum.photos/300?${i + 1}" alt="Image ${i + 1}">`;
  }
  elements.innerHTML = newHTML;
});
