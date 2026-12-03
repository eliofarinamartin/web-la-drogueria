const INITIAL_PRODUCTS_JSON = `[
    {"id": 1, "name": "Bocadillos", "description": "Bocadillo de cualquier tipo con ingredientes modificables", "price": 4.00},
    {"id": 2, "name": "Pulguita", "description": "Pan de semillas de menor tamaño con ingredientes modificables", "price": 2.00},
    {"id": 3, "name": "Chocolates", "description": "Gran variedad de sabores de chocolates a la taza", "price": 3.00},
    {"id": 4, "name": "Infusiones", "description": "Selección amplia de infusiones tanto frías como calientes", "price": 3.00}
]`;

let productList = JSON.parse(INITIAL_PRODUCTS_JSON);
let nextId = 5;

const hamburgerButton = document.getElementById("hamburger-button");
const mainNavigation = document.getElementById("main-navigation");
const productForm = document.getElementById("product-form");
const productIdInput = document.getElementById("product-id");
const productNameInput = document.getElementById("product-name");
const productDescriptionInput = document.getElementById("product-description");
const productPriceInput = document.getElementById("product-price");
const submitButton = document.getElementById("submit-button");
const cancelButton = document.getElementById("cancel-button");
const menuTableBody = document.getElementById("menu-table-body");

function toggleMenu() {
    mainNavigation.classList.toggle("active");
}

hamburgerButton.addEventListener("click", toggleMenu);

function showProducts() {
    let tableRows = "";

    for (let i = 0; i < productList.length; i++) {
        let product = productList[i];
        tableRows += "<tr>" +
            "<td>" + product.name + "</td>" +
            "<td>" + product.description + "</td>" +
            "<td>" + product.price.toFixed(2) + " €</td>" +
            "<td class='action-cell'>" +
                "<button type='button' class='edit-button' onclick='editProduct(" + product.id + ")'>Editar</button>" +
                "<button type='button' class='delete-button' onclick='deleteProduct(" + product.id + ")'>Eliminar</button>" +
            "</td>" +
        "</tr>";
    }

    menuTableBody.innerHTML = tableRows;
}

function saveProduct(event) {
    event.preventDefault();

    let id = productIdInput.value;
    let name = productNameInput.value;
    let description = productDescriptionInput.value;
    let price = parseFloat(productPriceInput.value);

    if (id === "") {
        // Create new product in JSON format
        let newProduct = {
            id: nextId,
            name: name,
            description: description,
            price: price
        };
        nextId++;
        productList.push(newProduct);
    } else {
        // Update existing product
        for (let i = 0; i < productList.length; i++) {
            if (productList[i].id === parseInt(id)) {
                productList[i].name = name;
                productList[i].description = description;
                productList[i].price = price;
            }
        }
    }

    let updatedJson = JSON.stringify(productList);
    productList = JSON.parse(updatedJson);

    resetForm();
    showProducts();
}

productForm.addEventListener("submit", saveProduct);

function editProduct(id) {
    for (let i = 0; i < productList.length; i++) {
        if (productList[i].id === id) {
            productIdInput.value = productList[i].id;
            productNameInput.value = productList[i].name;
            productDescriptionInput.value = productList[i].description;
            productPriceInput.value = productList[i].price;

            submitButton.textContent = "Guardar cambios";
            cancelButton.classList.remove("hidden");
        }
    }
}

function deleteProduct(id) {
    let newList = [];

    for (let i = 0; i < productList.length; i++) {
        if (productList[i].id !== id) {
            newList.push(productList[i]);
        }
    }

    productList = newList;
    showProducts();
}

function resetForm() {
    productForm.reset();
    productIdInput.value = "";
    submitButton.textContent = "Añadir producto";
    cancelButton.classList.add("hidden");
}

cancelButton.addEventListener("click", resetForm);

showProducts();