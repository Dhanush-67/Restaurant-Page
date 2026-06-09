import "./styles.css";
import restaurantImage from "./restaurant.png";

export function home() {
  const content = document.getElementById("content");
  content.innerHTML = "";
  const title = document.createElement("h1");
  const image = document.createElement("img");
  image.src = restaurantImage;
  image.alt = "Restaurant Image";
  image.classList.add("home-image");
  title.classList.add("home-title");
  title.textContent = "Welcome to Our Restaurant";
  const description = document.createElement("div");
  description.classList.add("home-description");

  description.innerHTML = `
    <p>Welcome to our cozy restaurant, where culinary excellence meets a warm ambiance!
    Indulge in our exquisite selection of dishes, crafted with the freshest ingredients.</p>
    <p><strong>Join us for an unforgettable dining experience!</strong></p>`;
  content.appendChild(title);
  content.appendChild(image);
  content.appendChild(description);
}
