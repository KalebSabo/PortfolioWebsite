const popupMessage = `The JavaScript worked!
Check out my GitHub below for how this was done:

https://github.com/KalebSabo

Looking to collaborate? Message me on LinkedIn:

https://www.linkedin.com/in/kalebsabo`;

function myFunction() {
  const btn = document.querySelector(".javascript_button");
  if (btn) {
    btn.textContent = "Pressed it!";
  }
  window.alert(popupMessage);
}
