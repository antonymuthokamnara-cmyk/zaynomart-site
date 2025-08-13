// Navigation functionality
const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main section");

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    sections.forEach(section => section.classList.add("hidden"));
    const target = document.querySelector(link.getAttribute("href"));
    if (target) target.classList.remove("hidden");
  });
});

// Toggle dark/light mode
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Product form toggle
const addProductBtn = document.getElementById("add-product-btn");
const addProductForm = document.getElementById("add-product-form");
addProductBtn?.addEventListener("click", () => {
  addProductForm.classList.toggle("hidden");
});

// Add product functionality
const productList = document.getElementById("product-list");
const productForm = document.getElementById("add-product-form");
productForm?.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("product-name").value;
  const price = document.getElementById("product-price").value;
  const image = document.getElementById("product-image").value;

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${image}" alt="${name}" style="width: 100%; border-radius: 8px;">
    <h4>${name}</h4>
    <p>KES ${price}</p>
  `;

  productList.appendChild(card);
  productForm.reset();
  addProductForm.classList.add("hidden");
});

// Example Chart.js chart
const ctx = document.getElementById('salesChart');
if (ctx) {
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      datasets: [{
        label: 'Monthly Sales',
        data: [5000, 8000, 7600, 9000, 10000, 11000, 9500],
        borderColor: '#0d6efd',
        fill: false
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}
const ctx = document.getElementById('salesChart').getContext('2d');

const salesData = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  datasets: [{
    label: 'Daily Sales (KES)',
    data: [12000, 9500, 15000, 18000, 20000, 22000, 17000],
    backgroundColor: 'rgba(54, 162, 235, 0.6)',
    borderColor: 'rgba(54, 162, 235, 1)',
    borderWidth: 1
  }]
};

new Chart(ctx, {
  type: 'bar',
  data: salesData,
  options: {
    responsive: true,
    plugins: {
      legend: { display: true },
      tooltip: { enabled: true }
    },
    scales: {
      y: { beginAtZero: true }
    }
  }
});
