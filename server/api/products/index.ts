import { products } from "../../data/products"

export default defineEventHandler(async (event) => {

  const method = event.node.req.method

  if (method === "GET") {
    return products
  }

  if (method === "POST") {

    const body = await readBody(event)

    const newProduct = {
      id: products.length + 1,
      title: body.title,
      price: body.price,
      description: body.description,
      image: body.image
    }

    products.push(newProduct)

    return {
      message: "Product created",
      product: newProduct
    }
  }

})