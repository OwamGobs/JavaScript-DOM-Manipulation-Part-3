const button = document.getElementById("generateButton");
const spellArea= document.getElementById("spellArea");

button.addEventListener("click", () => {
    const ingredients = document.querySelectorAll("#ingredientsList li");
    let count = 3;

     spellArea.textContent = "";

    const countdown = setInterval(() => {
        if (count > 0) {
            spellArea.textContent = ` Generated Spell activates in ${count}...`;
            count--;
        } else {
            clearInterval(countdown);

        const randomIndex = Math.floor(Math.random()* ingredients.length);
        const randomIngredient = ingredients[randomIndex].textContent;

        spellArea.textContent = `Generated Spell : ${randomIngredient}`;

  
       const randomColor = `hsl(${Math.floor(Math.random() * 360)}, 70%, 70%)`;
       spellArea.style.backgroundColor = randomColor;
        }
      },1000);   
});

const resetButton = document.getElementById("resetButton");

resetButton.addEventListener("click", () => {
     
    spellArea.textContent = "The spell appears here";
    spellArea.style.backgroundColor = "transparent";
    spellArea.style.padding = "0";
});