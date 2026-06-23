let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() !== "") {
        tasks.push(input.value);
        saveTasks();
        displayTasks();
        input.value = "";
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        list.innerHTML += `
        <li>
            ${task}
            <button onclick="deleteTask(${index})">
                Delete
            </button>
        </li>`;
    });
}

displayTasks();

const products = [
{
    name: "Laptop",
    category: "Electronics",
    price: 50000,
    rating: 4.5
},
{
    name: "Smart Phone",
    category: "Electronics",
    price: 25000,
    rating: 4.8
},
{
    name: "Shoes",
    category: "Fashion",
    price: 2000,
    rating: 4.2
},
{
    name: "T-Shirt",
    category: "Fashion",
    price: 800,
    rating: 4.1
}
];

function displayProducts(items) {

    let container =
    document.getElementById("productContainer");

    container.innerHTML = "";

    items.forEach(product => {

        container.innerHTML += `
        <div class="product">
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: ₹${product.price}</p>
            <p>Rating: ${product.rating}</p>
        </div>`;
    });
}

function filterProducts() {

    let category =
    document.getElementById("categoryFilter").value;

    let filtered = products.filter(product =>
        category === "All" ||
        product.category === category
    );

    displayProducts(filtered);
}

function sortProducts() {

    let sorted =
    [...products].sort((a, b) =>
        b.rating - a.rating
    );

    displayProducts(sorted);
}

displayProducts(products);