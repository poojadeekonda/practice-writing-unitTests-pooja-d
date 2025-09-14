function addItem(cart, item, quantity) {
    if (typeof item !== 'string' || typeof quantity !== 'number' || quantity <= 0) {
        return cart; // invalid input, return unchanged cart
    }

    // Check if item already exists
    let existingItem = cart.find(i => i.name === item);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ name: item, quantity: quantity });
    }
    return cart;
}

function removeItem(cart, item) {
    if (typeof item !== 'string') {
        return cart; // invalid input, return unchanged cart
    }
    return cart.filter(i => i.name !== item);
}

function getTotalItems(cart) {
    if (!Array.isArray(cart)) return 0;
    return cart.reduce((total, i) => total + i.quantity, 0);
}

module.exports = { addItem, removeItem, getTotalItems };
