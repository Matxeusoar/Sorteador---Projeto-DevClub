const buttonSortear = document.querySelector(".button-sortear")

function generateButton() {

    const min = Math.ceil(document.querySelector(".input-min").value)
    const max = Math.floor(document.querySelector(".input-max").value)
    const result = Math.floor(Math.random() * (max - min) + min);

    const numberResult = Math.floor(Math.random() * (max - min + 1)) + min;
    document.getElementById("resultado").textContent = `${numberResult}`;

}

buttonSortear.addEventListener("click", generateButton)