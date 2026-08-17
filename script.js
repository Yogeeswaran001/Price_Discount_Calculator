// Product variables

const productName = "Laptop";
const basePrice = 1000;
const discountPercent = 10;
const taxRate = 18;
const stockStatus = "in_stock";


// Calculate discounted price

function calculateDiscountedPrice(price, discount) {

    const discountAmount = price * discount / 100;

    return price - discountAmount;
}


// Calculate tax

function calculateTax(price, taxRate) {

    return price * taxRate / 100;
}


// Calculate final price

function calculateFinalPrice(price, discount, taxRate) {

    const discountedPrice = calculateDiscountedPrice(
        price,
        discount
    );

    const tax = calculateTax(
        discountedPrice,
        taxRate
    );

    return discountedPrice + tax;
}


// Check shipping

function isFreeShipping(finalPrice) {

    if (finalPrice >= 500) {
        return "Free Shipping";
    }

    return "Shipping: Rs.49";
}


// Get stock message

function getStockMessage(status) {

    if (status === "in_stock") {
        return "In Stock";
    }

    if (status === "limited") {
        return "Limited Stock";
    }

    if (status === "out_of_stock") {
        return "Out of Stock";
    }

    return "Unknown";
}


// Get HTML elements

const productNameInput = document.getElementById("productName");
const basePriceInput = document.getElementById("basePrice");
const discountInput = document.getElementById("discountPercent");
const taxInput = document.getElementById("taxRate");
const stockInput = document.getElementById("stockStatus");

const calculateButton = document.getElementById("calculateBtn");
const clearButton = document.getElementById("clearBtn");

const resultSection = document.getElementById("resultSection");


// Calculate button

calculateButton.addEventListener("click", function () {

    const name = productNameInput.value;
    const price = Number(basePriceInput.value);
    const discount = Number(discountInput.value);
    const taxRateValue = Number(taxInput.value);
    const stock = stockInput.value;


    // Simple validation

    if (name === "") {
        alert("Please enter product name.");
        return;
    }

    if (price <= 0) {
        alert("Please enter a valid price.");
        return;
    }

    if (discount < 0 || discount > 100) {
        alert("Discount must be between 0 and 100.");
        return;
    }

    if (taxRateValue < 0) {
        alert("Tax rate cannot be negative.");
        return;
    }

    if (stock === "") {
        alert("Please select stock status.");
        return;
    }


    // Calculate values

    const discountedPrice = calculateDiscountedPrice(
        price,
        discount
    );

    const tax = calculateTax(
        discountedPrice,
        taxRateValue
    );

    const finalPrice = calculateFinalPrice(
        price,
        discount,
        taxRateValue
    );

    const shipping = isFreeShipping(finalPrice);

    const stockMessage = getStockMessage(stock);


    // Display result

    document.getElementById("resProductName").textContent = name;

    document.getElementById("resBasePrice").textContent =
        price.toFixed(2);

    document.getElementById("resDiscount").textContent =
        discount + "%";

    document.getElementById("resDiscountedPrice").textContent =
        discountedPrice.toFixed(2);

    document.getElementById("resTax").textContent =
        tax.toFixed(2);

    document.getElementById("resFinalPrice").textContent =
        finalPrice.toFixed(2);

    document.getElementById("resShipping").textContent =
        shipping;

    document.getElementById("resStockStatus").textContent =
        stockMessage;


    // Show result

    resultSection.classList.remove("hidden");


    // Console output

    console.log("Product:", name);
    console.log("Base Price:", price);
    console.log("Discount:", discount + "%");
    console.log("Discounted Price:", discountedPrice);
    console.log("Tax:", tax);
    console.log("Final Price:", finalPrice);
    console.log("Shipping:", shipping);
    console.log("Stock:", stockMessage);

});


// Clear button

clearButton.addEventListener("click", function () {

    productNameInput.value = "";
    basePriceInput.value = "";
    discountInput.value = "";
    taxInput.value = "";
    stockInput.value = "";

    resultSection.classList.add("hidden");

});