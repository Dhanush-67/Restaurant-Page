export function contact() {
  const content = document.getElementById("content");
  content.innerHTML = ""; // Clear existing content

  const title = document.createElement("h1");
  title.textContent = "Contact Us";
  title.classList.add("contact-title");
  content.appendChild(title);

  const contactInfo = document.createElement("div");
  contactInfo.classList.add("contact-info");

  contactInfo.innerHTML = `
        <p><strong>Address:</strong> 123 Main Street, Anytown, USA</p>
        <p><strong>Phone:</strong> (123) 456-7890</p>
        <p><strong>Email:</strong> info@restaurant.com</p>
    `;
  content.appendChild(contactInfo);
}
