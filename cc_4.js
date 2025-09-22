const products = [
    { name: "Laptop", category: "electronics", price: 1000, inventory: 5 },
    { name: "Shirt", category: "apparel", price: 50, inventory: 10 },
    { name: "Apple", category: "groceries", price: 2, inventory: 20 },
    { name: "Vacuum Cleaner", category: "household", price: 150, inventory: 8 },
    { name: "Headphones", category: "electronics", price: 200, inventory: 3 }
];

function applyDiscount(product) {
    let discount = 0;
    switch (product.category) {
        case "electronics":
            discount = 0.2;
            break;
        case "apparel":
            discount = 0.15;
            break;
        case "groceries":
        case "household":
            discount = 0.1;
            break;
        default:
            discount = 0;
            break;
    }
    return product.price * (1 - discount);
}

function applyCustomerDiscount(total, customerType) {
    if (customerType === "student") {
        return total * 0.95;
    } else if (customerType === "senior") {
        return total * 0.93;
    } else {
        return total;
    }
}

for (let i = 0; i < 3; i++) {
    const customerType = i === 0 ? "student" : i === 1 ? "senior" : "regular"; // Different customer types for each iteration
    let cartTotal = 0;
    
    for (let product of products) {
        if (product.inventory > 0) {
            const discountedPrice = applyDiscount(product);
            cartTotal += discountedPrice;
            product.inventory--; // Reduce inventory for each item purchased
        }
    }

    cartTotal = applyCustomerDiscount(cartTotal, customerType);
    console.log(`Customer ${i + 1} (${customerType}) Total: $${cartTotal.toFixed(2)}`);
}

for (let product of products) {
    for (let key in product) {
        console.log(`${key}: ${product[key]}`);
    }
}

for (let [key, value] of Object.entries(products[0])) {
    console.log(`${key}: ${value}`);
}