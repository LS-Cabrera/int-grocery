import { beforeEach, describe, expect, test } from "vitest";
import Categories, { Product, type Category } from "../product";

describe("Product class", () => {
  let aProduct: Product;

  beforeEach(() => {
    aProduct = new Product("Manzana", 140, Categories.Fruits, 0);
  });

  test("stores product data", () => {
    expect(aProduct.getName()).toBe("Manzana");
    expect(aProduct.getPrice()).toBe(140);
    expect(aProduct.getCategory()).toBe(Categories.Fruits);
  });

  test("rejects invalid name", () => {
    expect(() => new Product("", 140, Categories.Fruits, 0)).toThrow();
  });

  test("rejects invalid price", () => {
    expect(() => new Product("Manzana", 0, Categories.Fruits, 0)).toThrow();
  });

  test("rejects an invalid category", () => {
    expect(() => aProduct.setCategory("Otra" as Category)).toThrow();
  });

  test("returns a product discount", () => {
    expect(aProduct.getDiscount()).toBe(0);
  });

  test("returns toString without discount", () => {
    expect(aProduct.toString()).toBe("Manzana");
  });

  test("returns toString with discount", () => {
    aProduct.setDiscount(10);
    expect(aProduct.toString()).toBe("Manzana Descuento: 10%");
  });

  test("check if discount is inavlid", () => {
    expect(() => aProduct.setDiscount(-10)).toThrow(
      "El descuento debe ser un número entre 0 y 100",
    );
  });
});
