import { beforeEach, describe, expect, test } from "vitest";
import { Grocery } from "../grocery";
import Categories from "../product";

describe("Grocery class", () => {
  let aGrocery: Grocery;

  beforeEach(() => {
    aGrocery = new Grocery("Verdulería");
  });

  test("stores a valid name", () => {
    expect(aGrocery.getName()).toBe("Verdulería");
  });

  test("rejects an empty name", () => {
    expect(() => new Grocery(" ")).toThrow();
  });

  test("adds products", () => {
    aGrocery.addProduct("Manzana", 140, Categories.Fruits, 0);
    aGrocery.addProduct("Zanahoria", 80, Categories.Vegetables, 0);

    expect(aGrocery.totalProducts()).toBe(2);
  });

  test("returns discounted products", () => {
    aGrocery.addProduct("Manzana", 140, Categories.Fruits, 10);
    aGrocery.addProduct("Pera", 140, Categories.Fruits, 0);

    expect(aGrocery.totalDiscountedProducts()).toBe(1);
  });

  test("returns list of products", () => {
    expect(aGrocery.getProducts().length).toBe(0);
  });
});
