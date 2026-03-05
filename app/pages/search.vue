<script setup>
const route = useRoute()

const query = ref(route.query.q || "")

const { data: products } = await useFetch(
'https://fakestoreapi.com/products'
)

const filteredProducts = computed(() =>
products.value?.filter(p =>
p.title.toLowerCase().includes(query.value.toLowerCase())
)
)
</script>

<template>

<div class="max-w-7xl mx-auto p-8">

<h1 class="text-2xl font-bold mb-6">
Search Products
</h1>

<input
v-model="query"
placeholder="Search..."
class="border p-3 rounded-lg w-full mb-8"
/>

<div class="grid md:grid-cols-4 gap-6">

<ProductCard
v-for="product in filteredProducts"
:key="product.id"
:product="product"
/>

</div>

</div>

</template>