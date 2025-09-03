# Frontend Mentor - Ping coming soon page solution

This is a solution to the [Ping coming soon page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ping-single-column-coming-soon-page-5cadd051fec04111f7b848da). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Submit their email address using an `input` field
- Receive an error message when the `form` is submitted if:
	- The `input` field is empty. The message for this error should say *"Whoops! It looks like you forgot to add your email"*
	- The email address is not formatted correctly (i.e. a correct email address should have this structure: `name@host.tld`). The message for this error should say *"Please provide a valid email address"*

### Screenshot

#### Mobile design
![Mobile design](./design/solution-mobile.png)
![Mobile design error state](./design/solution-mobile-error-state.png)
#### Desktop design
![Desktop design](./design/solution-desktop.png)
![Desktop design error state](./design/solution-desktop-error-state.png)

### Links

- Solution URL: [GitHub](https://github.com/marco-moya/Ping-coming-soon-page)
- Live Site URL: [GitHub Pages](https://marco-moya.github.io/Ping-coming-soon-page)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- JavaScript

### What I learned

- I learned how validated an email address field.
- Prevent default behavior to forms.
- Add error messages depending on the state of field.

```js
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
```

### Continued development

I want to keep improving:
- the understanding of syntaxis of regular expressions.
- the use of flex grow, basis and shrink to improve the creation of responsive pages.

### Useful resources

- [CSS reference](https://cssreference.io/) - This helped me to remember how to use some properties.
- [Curso JavaScript: 101. DOM: Ejercicios Prácticos | Validación de Formularios con HTML5](https://www.youtube.com/watch?v=dyaH-gdiD34) - This is a video which helped me understand how validate forms.

## Author

- Frontend Mentor - [@marco-moya](https://www.frontendmentor.io/profile/marco-moya)

## Acknowledgments

Thanks to Frontend Mentor for the challenges and to the community for the inspiration and feedback.

