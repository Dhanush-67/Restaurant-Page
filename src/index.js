import "./styles.css";
import { home } from "./home.js";
import { menu } from "./menu.js";
import { contact } from "./contact.js";

// Initial load
home();

// Example: If you have buttons in your template.html with these IDs:
// <button id="home-btn">Home</button>
// <button id="menu-btn">Menu</button>

document.getElementById("home-btn")?.addEventListener("click", home);
document.getElementById("menu-btn")?.addEventListener("click", menu);
document.getElementById("contact-btn")?.addEventListener("click", contact);
