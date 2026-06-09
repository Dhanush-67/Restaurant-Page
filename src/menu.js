import "./styles.css";

export function menu() {
  const content = document.getElementById("content");
  content.innerHTML = ""; // Clear existing content

  const title = document.createElement("h1");
  title.textContent = "Our Menu";
  title.classList.add("menu-title");
  content.appendChild(title);

  const menuContainer = document.createElement("div");
  menuContainer.classList.add("menu-container");

  const menuItems = [
    {
      name: "Classic Burger",
      description:
        "A juicy beef patty with lettuce, tomato, and our secret sauce.",
      price: "$12",
    },
    {
      name: "Margherita Pizza",
      description: "Fresh mozzarella, basil, and tomato sauce on a thin crust.",
      price: "$15",
    },
    {
      name: "Garden Salad",
      description: "Fresh greens, cherry tomatoes, and balsamic vinaigrette.",
      price: "$10",
    },
  ];

  menuItems.forEach((item) => {
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("menu-item");

    itemDiv.innerHTML = `
      <h3>${item.name} <span>${item.price}</span></h3>
      <p>${item.description}</p>
    `;

    menuContainer.appendChild(itemDiv);
  });

  content.appendChild(menuContainer);
}
