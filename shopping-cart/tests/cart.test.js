const { addItem, removeItem, getTotalItems } = require('../cart');

describe("Shopping Cart Module", () => {

    describe("addItem", () => {
        test("Positive: should add a new item", () => {
            let cart = [];
            cart = addItem(cart, "apple", 3);
            expect(cart).toEqual([{ name: "apple", quantity: 3 }]);
        });

        test("Negative: should not add item with negative quantity", () => {
            let cart = [];
            cart = addItem(cart, "banana", -2);
            expect(cart).toEqual([]);
        });

        test("Edge Case: should not add item with quantity 0", () => {
            let cart = [];
            cart = addItem(cart, "orange", 0);
            expect(cart).toEqual([]);
        });
    });

    describe("removeItem", () => {
        test("Positive: should remove an existing item", () => {
            let cart = [{ name: "apple", quantity: 2 }];
            cart = removeItem(cart, "apple");
            expect(cart).toEqual([]);
        });

        test("Negative: should not remove non-existing item", () => {
            let cart = [{ name: "apple", quantity: 2 }];
            cart = removeItem(cart, "banana");
            expect(cart).toEqual([{ name: "apple", quantity: 2 }]);
        });

        test("Edge Case: remove last item from cart", () => {
            let cart = [{ name: "pear", quantity: 1 }];
            cart = removeItem(cart, "pear");
            expect(cart).toEqual([]);
        });
    });

    describe("getTotalItems", () => {
        test("Positive: should return total number of items", () => {
            let cart = [{ name: "apple", quantity: 2 }, { name: "banana", quantity: 3 }];
            expect(getTotalItems(cart)).toBe(5);
        });

        test("Negative: should return 0 for empty cart", () => {
            let cart = [];
            expect(getTotalItems(cart)).toBe(0);
        });

        test("Edge Case: should handle large quantities", () => {
            let cart = [{ name: "apple", quantity: 1000 }];
            expect(getTotalItems(cart)).toBe(1000);
        });
    });
});
