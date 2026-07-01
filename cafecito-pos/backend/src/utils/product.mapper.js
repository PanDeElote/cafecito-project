import { mapDocument } from "./mapDocument.js";

const BASE_URL =
  process.env.BASE_URL || "http://localhost:4000";

export function mapProduct(product) {
  const obj = mapDocument(product);

  return {
    ...obj,
    image:
    obj.image.startsWith("http")
    ? obj.image
    : `${BASE_URL}${obj.image}`,
  };
}
