
const ardoiseArea = document.getElementById("ardoise");

for (let i = 0; i < 64000; i++) {
    
    const newDiv = document.createElement("div")
    newDiv.classList.add("pixel");
    // newDiv.textContent = ".";

    ardoiseArea.appendChild(newDiv);
    
}

ardoiseArea.addEventListener("mouseover", (event) => {
    if (event.target.classList.contains("pixel")) {
        event.target.style.backgroundColor = "black";
    }
});
