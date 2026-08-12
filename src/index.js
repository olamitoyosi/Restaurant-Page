import "./style.css";
import Restaurant from "./restaurant.jpg";
import { homeTab } from "./homepage.js";
import { aboutTab } from "./about.js";
import { contactTab } from "./contact.js";


//alert('How are you lot today.');//
const divID = document.querySelector('#content');

const homeBtn = document.querySelector('#home');
const contactBtn = document.querySelector('#contact');
const aboutBtn = document.querySelector('#about');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.classList.add('nav-btn');
})






homeBtn.addEventListener('click', homeTab);
contactBtn.addEventListener('click', contactTab);
aboutBtn.addEventListener('click', aboutTab);



homeTab();
