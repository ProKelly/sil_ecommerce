<script setup>
const route = useRoute()
const router = useRouter()

const { data: product } = await useFetch(
`https://fakestoreapi.com/products/${route.params.id}`
)

async function updateProduct(){

await $fetch(
`https://fakestoreapi.com/products/${route.params.id}`,
{
method:'PUT',
body:product.value
}
)

router.push(`/products/${route.params.id}`)
}
</script>

<template>

<div class="max-w-2xl mx-auto p-10">

<h1 class="text-2xl font-bold mb-6">
Edit Product
</h1>

<ProductForm
v-if="product"
:product="product"
@submit="updateProduct"
/>

</div>

</template>