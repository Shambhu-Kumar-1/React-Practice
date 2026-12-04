// alert("JavaScript is connected successfully!");

let paragraph = document.createElement("p");
paragraph.textContent = "Hello from JS"

/* it shows on browser console */
// console.log(paragraph); 

/* to view it on display we have to append it in html body */

document.body.appendChild(paragraph)


import { user } from "./importExport.js";
import skill from "./importExport.js";

console.log(user);
console.log(skill);

