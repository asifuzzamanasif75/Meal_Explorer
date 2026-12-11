var allMeals = [];

function searchFromHero() {

    var mealTitle = document.getElementById("heroMealBox").value;

    document.getElementById("mealBox").value = mealTitle;

    connect();

    document.getElementById("searchSection").scrollIntoView();

}

function connect() {

    var mealTitle = document.getElementById("mealBox").value;
    var resultCount = parseInt(document.getElementById("resultBox").value);

    var oldContent = document.getElementById("showArea");
    var message = document.getElementById("message");
    var showAllButton = document.getElementById("showAllButton");

    oldContent.textContent = "";
    message.textContent = "";
    showAllButton.style.display = "none";
    allMeals = [];

    if (mealTitle == "") {
        message.innerHTML = "<p class='text-danger'>Please enter a meal name.</p>";
        return;
    }

    if (isNaN(resultCount) || resultCount < 1) {
        message.innerHTML = "<p class='text-danger'>Please enter a result number greater than 0.</p>";
        return;
    }

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(mealTitle)}`;

    message.innerHTML = "<p class='text-muted'>Searching for meals...</p>";

    fetch(url)
    .then(res => res.json())
    .then(data => display(data, resultCount))
    .catch(error => {
        message.innerHTML = "<p class='text-danger'>Unable to load meal data. Please check your internet connection.</p>";
    });

}

function display(data, resultCount) {

    var message = document.getElementById("message");
    var showAllButton = document.getElementById("showAllButton");

    message.textContent = "";

    if (data.meals == null) {
        message.innerHTML = "<p class='text-danger'>No meals found. Please try another search.</p>";
        return;
    }

    allMeals = data.meals;

    var showCount = resultCount;

    if (showCount > allMeals.length) {
        showCount = allMeals.length;
    }

    displayMeals(0, showCount);

    message.innerHTML = `<p class="text-success">Found ${allMeals.length} meal(s). Showing ${showCount} meal(s).</p>`;

    if (showCount < allMeals.length) {
        showAllButton.style.display = "inline-block";
    }

}

function displayMeals(start, end) {

    var oldContent = document.getElementById("showArea");

    for (var i = start; i < end; i++) {

        var newDiv = document.createElement("div");

        newDiv.classList.add("col-lg-4", "col-md-6", "col-12");

        newDiv.innerHTML = `
            <div class="meal-card">
                <img src="${allMeals[i].strMealThumb}" alt="${allMeals[i].strMeal}">
                <div class="meal-details">
                    <span class="meal-id">Meal ID: ${allMeals[i].idMeal}</span>
                    <h5>${allMeals[i].strMeal}</h5>
                    <p><b>Meal Name:</b> ${allMeals[i].strMeal}</p>
                    <p><b>Meal Title:</b> ${allMeals[i].strMeal}</p>
                    <p><b>Cooking Instruction:</b></p>
                    <p class="instruction-text">${allMeals[i].strInstructions}</p>
                </div>
            </div>
        `;

        oldContent.appendChild(newDiv);

    }

}

function showAll() {

    var oldCount = document.getElementById("showArea").children.length;

    displayMeals(oldCount, allMeals.length);

    document.getElementById("showAllButton").style.display = "none";

    document.getElementById("message").innerHTML =
        `<p class="text-success">Showing all ${allMeals.length} meal(s).</p>`;

}
