import { products } from "../../data/products"

export default defineEventHandler(async (event) => {

  const id = Number(getRouterParam(event, "id"))
  const method = event.node.req.method

  const productIndex = products.findIndex(p => p.id === id)

  if (productIndex === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: "Product not found"
    })
  }

  if (method === "GET") {
    return products[productIndex]
  }

  if (method === "PUT") {

    const body = await readBody(event)

    products[productIndex] = {
      ...products[productIndex],
      ...body
    }

    return {
      message: "Product updated",
      product: products[productIndex]
    }
  }

  if (method === "DELETE") {

    const deleted = products.splice(productIndex, 1)

    return {
      message: "Product deleted",
      product: deleted[0]
    }
  }

})