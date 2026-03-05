<script setup>
const { data: products, pending, error, refresh } = await useFetch('/api/products')

async function deleteProduct(id) {
  await $fetch(`/api/products/${id}`, {
    method: "DELETE"
  })

  refresh()
}
</script>

<template>
<div class="min-h-screen bg-white flex flex-col">

  <!-- NAVBAR -->
  <header class="bg-green-700 text-white shadow-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

      <!-- Logo -->
      <NuxtLink to="/" class="text-2xl font-bold tracking-wide">
        GreenStore
      </NuxtLink>

      <!-- Navigation -->
      <nav class="hidden md:flex items-center space-x-6 text-sm font-medium">

        <NuxtLink to="/" class="hover:text-green-200">
          Home
        </NuxtLink>

        <NuxtLink to="/search" class="hover:text-green-200">
          Search
        </NuxtLink>

        <NuxtLink to="/products/create" class="hover:text-green-200">
          Add Product
        </NuxtLink>

      </nav>

    </div>
  </header>


  <!-- HERO -->
  <section class="bg-green-50 py-14">
    <div class="max-w-7xl mx-auto px-6 text-center">

      <h2 class="text-4xl font-bold text-green-800">
        Discover Quality Products
      </h2>

      <p class="mt-4 text-gray-600 max-w-2xl mx-auto">
        Shop premium items at unbeatable prices. Clean design. Smooth experience.
      </p>

      <div class="mt-8 flex justify-center gap-4">

        <NuxtLink
          to="/search"
          class="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg"
        >
          Browse Products
        </NuxtLink>

        <NuxtLink
          to="/products/create"
          class="border border-green-700 text-green-700 px-6 py-3 rounded-lg hover:bg-green-700 hover:text-white transition"
        >
          Add New Product
        </NuxtLink>

      </div>

    </div>
  </section>


  <!-- PRODUCTS -->
  <section class="py-12 flex-grow">
    <div class="max-w-7xl mx-auto px-6">

      <h2 class="text-2xl font-bold text-gray-800 mb-8">
        Latest Products
      </h2>

      <!-- Loading -->
      <div v-if="pending" class="text-center text-green-700 font-medium">
        Loading products...
      </div>

      <!-- Error -->
      <div v-else-if="error" class="text-center text-red-600">
        Failed to load products.
      </div>

      <!-- Products Grid -->
      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      >

        <div
          v-for="product in products"
          :key="product.id"
          class="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 flex flex-col"
        >

          <!-- Clickable Image -->
          <NuxtLink :to="`/products/${product.id}`">

            <div class="h-52 flex items-center justify-center p-6 bg-gray-50 rounded-t-2xl">
              <img
                :src="product.image"
                class="h-full object-contain hover:scale-105 transition"
                :alt="product.title"
              />
            </div>

          </NuxtLink>


          <!-- Content -->
          <div class="p-5 flex flex-col flex-grow">

            <NuxtLink :to="`/products/${product.id}`">

              <h3 class="font-semibold text-gray-800 line-clamp-2 hover:text-green-700">
                {{ product.title }}
              </h3>

            </NuxtLink>

            <p class="text-green-700 text-xl font-bold mt-3">
              ${{ product.price }}
            </p>


            <!-- ACTION BUTTONS -->
            <div class="mt-auto pt-4 flex gap-2">

              <NuxtLink
                :to="`/products/${product.id}`"
                class="flex-1 text-center bg-green-700 hover:bg-green-800 text-white py-2 rounded-lg"
              >
                View
              </NuxtLink>

              <NuxtLink
                :to="`/products/edit/${product.id}`"
                class="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
              >
                Edit
              </NuxtLink>

              <button
                @click="deleteProduct(product.id)"
                class="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
              >
                Delete
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  </section>


  <!-- FOOTER -->
  <footer class="bg-green-700 text-white mt-16">
    <div class="max-w-7xl mx-auto px-6 py-8 text-center text-sm">

      <div class="mb-3 flex justify-center gap-6">

        <NuxtLink to="/" class="hover:text-green-200">
          Home
        </NuxtLink>

        <NuxtLink to="/search" class="hover:text-green-200">
          Search
        </NuxtLink>

        <NuxtLink to="/products/create" class="hover:text-green-200">
          Add Product
        </NuxtLink>

      </div>

      © 2026 GreenStore. All rights reserved.

    </div>
  </footer>

</div>
</template>