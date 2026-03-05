<script setup>
const props = defineProps({
  product: Object
})

const emit = defineEmits(["delete"])
</script>

<template>
<div class="bg-white rounded-2xl shadow hover:shadow-lg border flex flex-col">

  <NuxtLink :to="`/products/${product.id}`">
    <div class="h-52 flex items-center justify-center p-6 bg-gray-50">
      <img :src="product.image" class="h-full object-contain"/>
    </div>
  </NuxtLink>

  <div class="p-5 flex flex-col flex-grow">

    <NuxtLink :to="`/products/${product.id}`">
      <h3 class="font-semibold text-gray-800 line-clamp-2">
        {{ product.title }}
      </h3>
    </NuxtLink>

    <p class="text-green-700 text-xl font-bold mt-2">
      ${{ product.price }}
    </p>

    <div class="flex gap-2 mt-auto pt-4">

      <NuxtLink
        :to="`/products/edit/${product.id}`"
        class="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg"
      >
        Edit
      </NuxtLink>

      <button
        @click="$emit('delete', product.id)"
        class="flex-1 bg-red-600 text-white py-2 rounded-lg"
      >
        Delete
      </button>

    </div>

  </div>
</div>
</template>