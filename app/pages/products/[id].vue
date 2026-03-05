<script setup>
const route = useRoute()

const { data: product } = await useFetch(
`https://fakestoreapi.com/products/${route.params.id}`
)
</script>

<template>

<div class="max-w-6xl mx-auto p-10">

<NuxtLink to="/" class="text-green-700">
← Back
</NuxtLink>

<div class="grid md:grid-cols-2 gap-10 mt-6">

<div class="bg-gray-50 p-8 flex justify-center">
<img :src="product.image" class="h-80 object-contain"/>
</div>

<div>

<h1 class="text-3xl font-bold">
{{ product.title }}
</h1>

<p class="text-green-700 text-2xl mt-4">
${{ product.price }}
</p>

<p class="text-gray-600 mt-6">
{{ product.description }}
</p>

</div>

</div>

</div>

</template>