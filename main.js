"use strict";

let data = document.getElementById("data");
let mealDetails = document.getElementById("mealDetails");
let search = document.getElementById("search");
let contact = document.getElementById("contact");
let searchTimeout;
function debounce(func, delay) {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(func, delay);
}

$("document").ready(() => {
  $("#loading").fadeOut(2000, () => {
    $("body").css("overflow", "auto");
    getCategoryMeals("Seafood");
  });
});


$(".side-nav").css("left", -$(".side-nav-inner").innerWidth());
$("#closeIcon").fadeOut(0);
$(".side-nav ul li").css("top", 150);

let left = $(".side-nav-inner").innerWidth();

function closeSideNav() {
  $(".side-nav").css("left", -left);
  $("#closeIcon").fadeOut(0);
  $("#openIcon").fadeIn(0);
  $(".side-nav ul li").animate({ top: 150 }, 80);
}

function openSideNav() {
  $(".side-nav").css("left", 0);
  $("#closeIcon").fadeIn(0);
  $("#openIcon").fadeOut(0);
  for (let i = 0; i < 5; i++) {
    $(".side-nav ul li")
      .eq(i)
      .animate({ top: 0 }, (i + 2) * 80);
  }
}

$(".menuIcon").click(() => {
  if ($(".side-nav").css("left") === "0px") {
    closeSideNav();
  } else {
    openSideNav();
  }
});

$("#mealDetails").fadeOut(0);
$("#categories").fadeOut(0);
$("#area").fadeOut(0);
$("#ingredients").fadeOut(0);
$("#search").fadeOut(0);
$("#contact").fadeOut(0);

function displayMeals(meals) {
  $("#data").css("opacity", 1);
  $("#search").fadeOut(300);
  $("#contact").fadeOut(300);

  data.innerHTML = meals
    .map(
      (meal) => `<div class="col-md-3">
              <div class="card rounded-2" onclick="getMealDetails('${meal.idMeal}')">
                <img src="${meal.strMealThumb}" alt="Meal" />
                <div class="overlay text-center">
                <h5 class="fs-5 text-black">${meal.strMeal}</h5>
              </div>
            </div>
          </div>`
    )
    .join("");
}

async function getCategoryMeals(category) {
  $("#loading").fadeIn(300);

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );
  response = await response.json();

  displayMeals(response.meals.slice(0, 20));

  $("#loading").fadeOut(300);
}

async function getMealDetails(mealID) {
  $("#loading").fadeIn(300);

  data.innerHTML = "";

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`
  );
  response = await response.json();

  displayMealDetails(response.meals[0]);

  $("#loading").fadeOut(300);
}

function displayMealDetails(meal) {

  let ingredients = "";

  for (let i = 0; i < 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients += `<li class="alert alert-light m-1 py-1 px-2">${meal[`strMeasure${i}`]
        } ${meal[`strIngredient${i}`]}</li>`;
    }
  }


  let tags = meal.strTags?.split(",") ?? [];
  let tagsStr = "";

  for (let i = 0; i < tags.length; i++) {
    tagsStr += `
    <li class="alert alert-light m-1 py-1 px-2">${tags[i]}</li>`;
  }

  let box = `
  <div class="row pt-5">
    <div class="col-md-4 mb-3 mb-md-0">
      <div>
        <img
          src="${meal.strMealThumb}"
          alt="meal"
          class="img-fluid rounded-3 shadow border"
        />
        <h2 class="mt-2 text-warning fw-bold">${meal.strMeal}</h2>
      </div>
    </div>
    <div class="col-md-8">
      <button onclick="getCategoryMeals('Seafood')" class="btn btn-outline-warning mb-4">
        <i class="fa-solid fa-arrow-left me-2"></i>Back to Meals
      </button>

      <h3 class="fw-bold text-warning">Instructions</h3>
      <p>${meal.strInstructions}</p>

      <h5 class="mt-2">
        <span class="fw-bold text-warning">Area : </span>${meal.strArea}
      </h5>

      <h5 class="mt-2">
        <span class="fw-bold text-warning">Category : </span>${meal.strCategory}
      </h5>

      <h5 class="mt-2 fw-bold text-warning">Recipes :</h5>
      <ul class="list-unstyled d-flex g-3 flex-wrap">
        ${ingredients}
      </ul>

      <h5 class="mt-2 fw-bold text-warning">Tags :</h5>
      <ul class="list-unstyled d-flex g-3 flex-wrap">
        ${tagsStr}
      </ul>

      <a
        target="_blank"
        href="${meal.strSource}"
        class="btn btn-primary mt-2 me-1"
        ><i class="fa-solid fa-link me-2"></i>Source</a
      >
      <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger mt-2"
        ><i class="fa-brands fa-youtube me-2"></i>Youtube</a
      >
    </div>
  </div>
  `;

  data.innerHTML = box;
}


$("#categoriesLink").click(() => {
  getCategories();
  closeSideNav();
});

async function getCategories() {
  $("#loading").fadeIn(300);
  data.innerHTML = "";

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/categories.php`
  );
  response = await response.json();

  displayCategories(response.categories);

  $("#loading").fadeOut(300);
}

function displayCategories(apiCategories) {

  let content = apiCategories
    .map(
      (category) =>
        `
        <div class="col-sm-12 col-md-6 col-lg-4">
            <div class="card rounded-2" onclick="getCategoryMeals('${category.strCategory
        }')">
              <img src="${category.strCategoryThumb}" alt="Category" />
              <div class="overlay text-center">
              <h4 class="text-black">${category.strCategory}</h4>
              <p class="text-black">${category.strCategoryDescription
          .split(" ")
          .slice(0, 20)
          .join(" ")}...</p>
              </div>
            </div>
          </div>
        `
    )
    .join(" ");

  data.innerHTML = `<div class="container-lg p-5"><div class="row g-3">${content}</div></div>`;
}

$("#areaLink").click(() => {
  getArea();
  closeSideNav();
});

async function getArea() {
  $("#loading").fadeIn(300);
  data.innerHTML = "";
  let respone = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
  );
  respone = await respone.json();

  displayArea(respone.meals);

  $("#loading").fadeOut(300);
}

async function getAreaMeals(area) {
  $("#loading").fadeIn(300);

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
  );
  response = await response.json();

  displayMeals(response.meals.slice(0, 20));

  $("#loading").fadeOut(300);
}

function displayArea(apiArea) {

  let content = apiArea
    .map(
      (data) => `
        <div class="col-md-3">
          <div class="card rounded-2 text-center py-3" onclick="getAreaMeals('${data.strArea}')">
            <i class="fa-solid fa-earth-americas fa-3x mb-3 text-white"></i>
            <h4 class="mb-0 text-white">${data.strArea}</h4> 
          </div>
        </div>
      `
    )
    .join(" ");

  data.innerHTML = `<div class="container-lg p-5"><div class="row g-3">${content}</div></div>`;
}

$("#ingredientsLink").click(() => {
  getIngredients();
  closeSideNav();
});

async function getIngredients() {
  $("#loading").fadeIn(300);
  data.innerHTML = "";

  let respone = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
  );
  respone = await respone.json();

  displayIngredients(respone.meals.slice(0, 20));

  $("#loading").fadeOut(300);
}

async function getIngredientsMeals(ingredients) {
  $("#loading").fadeIn(300);

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredients}`
  );
  response = await response.json();

  displayMeals(response.meals.slice(0, 20));

  $("#loading").fadeOut(300);
}

function displayIngredients(ingredient) {
  let content = ingredient
    .map(
      (data) =>
        `
        <div class="col-md-3">
          <div class="card rounded-2" onclick="getIngredientsMeals('${data.strIngredient
        }')">
            <img src="https://www.themealdb.com/images/ingredients/${data.strIngredient
        }.png" alt="ingredient" />
            <div class="overlay text-center">
            <h4 class="text-black">${data.strIngredient}</h4>
            <p class="text-black">${data.strDescription?.split(" ").slice(0, 20).join(" ")}...</p>
            </div>
          </div>
        </div>
      `
    )
    .join("");

  data.innerHTML = `<div class="container-lg p-5"><div class="row g-3">${content}</div></div>`;
}

function displaySearchPage() {
  closeSideNav();
  data.innerHTML = `
      <div class="container-lg p-4 pt-5">
        <h2 class="text-warning mb-4">Search Meals</h2>
        <div id="searchInputs" class="row g-3">
          <div id="searchByName" class="col-md-6">
            <div class="input-container">
              <input placeholder="Search By Name" id="name" type="text"/>
              <label for="name" class="input-label">Search By Name</label>
              <span class="input-highlight"></span>
            </div>
          </div>
          <div id="searchByFLetter" class="col-md-6">
            <div class="input-container">
              <input placeholder="Search By First Letter" id="fLetter" type="text" maxlength="1"/>
              <label for="fLetter" class="input-label">Search By First Letter</label>
              <span class="input-highlight"></span>
            </div>
          </div>
        </div>
      </div>
    `;

  $("#name").keyup(function () {
    const term = $(this).val();

    debounce(() => searchByName(term), 400);
  });

  $("#fLetter").keyup(function () {
    let term = $(this).val();
    if (term.length > 1) {
      term = term.charAt(0);
      $(this).val(term);
    }
    searchByFLetter(term);
  });
}

function displayContactPage() {
  closeSideNav();
  data.innerHTML = `
        <div class="container-lg p-4 pt-5 text-center">
            <h2 class="text-warning mb-4">Contact Us</h2>
            <form id="contactInputs" class="row">
                <div class="col-md-6">
                  <div class="input-container">
                    <input placeholder="Enter Your Name" id="uName" type="text" />
                    <label for="uName" class="input-label">Enter Your Name</label>
                    <span class="input-highlight"></span>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="input-container">
                    <input placeholder="Enter Your Email" id="email" type="email" />
                    <label for="email" class="input-label">Enter Your Email</label>
                    <span class="input-highlight"></span>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="input-container">
                    <input placeholder="Enter Your Phone" id="phone" type="tel" />
                    <label for="phone" class="input-label">Enter Your Phone</label>
                    <span class="input-highlight"></span>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="input-container">
                    <input placeholder="Enter Your Age" id="age" type="number" />
                    <label for="age" class="input-label">Enter Your Age</label>
                    <span class="input-highlight"></span>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="input-container">
                    <input
                      placeholder="Enter Your Password"
                      id="password"
                      type="password"
                    />
                    <label for="password" class="input-label"
                      >Enter Your Password</label
                    >
                    <span class="input-highlight"></span>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="input-container">
                    <input
                      placeholder="Repeat Your Password"
                      id="rePassword"
                      type="password"
                    />
                    <label for="rePassword" class="input-label"
                      >Repeat Your Password</label
                    >
                    <span class="input-highlight"></span>
                  </div>
                </div>

                <button id="submitBtn" class="btn btn-outline-warning px-5 mt-5 disabled">
                    Submit
                </button>
            </form>
        </div>
    `;
  $("#uName").keyup(function () { inputsValidation(); });
  $("#email").keyup(function () { inputsValidation(); });
  $("#phone").keyup(function () { inputsValidation(); });
  $("#age").keyup(function () { inputsValidation(); });
  $("#password").keyup(function () { inputsValidation(); });
  $("#rePassword").keyup(function () { inputsValidation(); });
}

$("#searchLink").click(displaySearchPage);
$("#contactUs").click(displayContactPage);


async function searchByName(term) {
  $("#loading").fadeIn(300);

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`
  );
  response = await response.json();

  let resultsHtml = '';
  if (response.meals) {
    resultsHtml = response.meals.map(
      (meal) => `<div class="col-md-3">
              <div class="card rounded-2" onclick="getMealDetails('${meal.idMeal}')">
                <img src="${meal.strMealThumb}" alt="Meal" />
                <div class="overlay text-center">
                <h5 class="fs-5 text-black">${meal.strMeal}</h5>
              </div>
            </div>
          </div>`
    ).join("");
    data.innerHTML = `<div class="container-lg p-5"><div class="row g-3">${resultsHtml}</div></div>`;
  } else {
    data.innerHTML = `<div class="container-lg p-5"><h2 class="text-center text-warning mt-5">No meals found matching '${term}'</h2></div>`;
  }

  $("#loading").fadeOut(300);
}

async function searchByFLetter(term) {
  $("#loading").fadeIn(300);

  if (term === "") {
    term = "l";
  }

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${term}`
  );
  response = await response.json();

  let resultsHtml = '';
  if (response.meals) {
    resultsHtml = response.meals.map(
      (meal) => `<div class="col-md-3">
              <div class="card rounded-2" onclick="getMealDetails('${meal.idMeal}')">
                <img src="${meal.strMealThumb}" alt="Meal" />
                <div class="overlay text-center">
                <h5 class="fs-5 text-black">${meal.strMeal}</h5>
              </div>
            </div>
          </div>`
    ).join("");
    data.innerHTML = `<div class="container-lg p-5"><div class="row g-3">${resultsHtml}</div></div>`;
  } else {
    data.innerHTML = `<div class="container-lg p-5"><h2 class="text-center text-warning mt-5">No meals found starting with '${term}'</h2></div>`;
  }

  $("#loading").fadeOut(300);
}

function inputsValidation() {
  let isValid = nameValidation() && emailValidation() && phoneValidation() && ageValidation() && passwordValidation() && repasswordValidation();
  let submitBtn = document.getElementById("submitBtn");

  if (isValid) {
    submitBtn.classList.remove("disabled");
    $(submitBtn).css("cursor", "pointer");
  } else {
    submitBtn.classList.add("disabled");
    $(submitBtn).css("cursor", "not-allowed");
  }
  return isValid;
}

function nameValidation() {
  let isValid = /^[a-zA-Z ]+$/.test($("#uName").val());
  return isValid;
}

function emailValidation() {
  let isValid = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test($("#email").val());
  return isValid;
}

function phoneValidation() {
  let isValid = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test($("#phone").val());
  return isValid;
}

function ageValidation() {
  let isValid = /^(0?[1-9]|[1-9][0-9]|[1][1-9][1-9]|200)$/.test($("#age").val());
  return isValid;
}

function passwordValidation() {
  let isValid = /^(?=.*\d)(?=.*[a-z])[0-9a-zA-Z]{8,}$/.test($("#password").val());
  return isValid;
}

function repasswordValidation() {
  let isValid = $("#rePassword").val() === $("#password").val();
  return isValid;
}