const input = document.getElementById("name");
const btn = document.getElementById("btn");
const list = document.getElementById("list");
//we use async because fetch and cause we are using wait only works inside async
async function search(name) {
  try {
    const response = await fetch(
      "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=" + name,
    );
    if (!response.ok) {
      throw new Error("Request failed " + response.status);
    }
    const data = await response.json();
    //wipe old results off the page before showing new ones
    list.textContent = "";

    if (data.drinks === null) {
      list.textContent = "No drinks found";
      return; //stops the function there
    }
    console.log(data.drinks.length);

    data.drinks.forEach((drink) => {
      let newList = document.createElement("li");
      newList.textContent = drink.strDrink; // cocktail name
      list.appendChild(newList); //it pusts the list inside the ul on the page
    });
  } catch (error) {
    list.textContent = "Something went wrong";
    console.log("Something went wrong");
    console.log(error.message);
    console.log(error.cause);
  }
}

btn.addEventListener("click", () => {
  console.log(input.value);
  search(input.value.trim()); //cuts space off both ends of what was typed
});
