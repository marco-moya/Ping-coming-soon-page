const d = document,
  $form = d.getElementById("form"),
  $inputs = d.querySelectorAll("input"),
  $inputEmail = d.getElementById("email"),
  $btn = d.getElementById("button"),
  $errorMessage = d.getElementById("error-message");

  
const regex = {
  email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/
};

const messages = {
  email: "Please provide a valid email address"
};

const validField = (fieldRegex, inputElement, field) => {
  if (inputElement.value == "") {
    d.getElementById("error-message").innerText = `Whoops! It looks like you forgot to add your ${field}`;
    inputElement.classList.add("page__input-error");
  } else if (!fieldRegex.test(inputElement.value)) {
    d.getElementById("error-message").innerText = messages[field];
    inputElement.classList.add("page__input-error");
  } else {
    inputElement.value = "";
    d.getElementById("error-message").innerText = "";
    inputElement.classList.remove("page__input-error");
    console.log("Email address valid");
  }
}

$btn.addEventListener("click", e => {
  $inputs.forEach( (input) => {
    const field = input.name;
    validField(regex[field], input, field);
  } );
});

$form.addEventListener("submit", e => {
  e.preventDefault();
});