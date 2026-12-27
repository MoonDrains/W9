const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

function randomColor() {
    const randomIndex = Math.floor(Math.random() * COLORS.length);
    return COLORS[randomIndex];
}

function createCard() {

    // 1 - Random color for card
    let card = document.createElement("div");
    card.className = "card";
    card.style.backgroundColor = randomColor();

    // 2 - Set card text
    let text = document.createElement("p");
    text.textContent = "Description";
    card.appendChild(text);

    // 3 - Set card footer
    let footer = document.createElement("div");
    footer.className = "card-footer";

    let btnRemove = document.createElement("button");
    btnRemove.textContent = "Remove Card";

    footer.appendChild(btnRemove);
    card.appendChild(footer);

    // 4 - Manage footer button
    btnRemove.addEventListener("click", function(){
        card.remove();
    });

    // 5 - Add card to containers
    document.querySelector("#container").appendChild(card);
}

const btnCreate = document.querySelector("#create");
btnCreate.addEventListener("click", createCard);