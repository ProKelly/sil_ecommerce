<script setup>
const props = defineProps({
  product: Object
})

const emit = defineEmits(["submit"])
</script>

<template>
<form
  class="space-y-4"
  @submit.prevent="$emit('submit')"
>

<input
v-model="product.title"
placeholder="Product Title"
class="w-full border rounded-lg p-3"
/>

<input
v-model="product.price"
placeholder="Price"
class="w-full border rounded-lg p-3"
/>

<input
v-model="product.image"
placeholder="Image URL"
class="w-full border rounded-lg p-3"
/>

<textarea
v-model="product.description"
placeholder="Description"
class="w-full border rounded-lg p-3"
/>

<button
class="bg-green-700 text-white px-6 py-3 rounded-lg w-full"
>
Save Product
</button>

</form>
</template>