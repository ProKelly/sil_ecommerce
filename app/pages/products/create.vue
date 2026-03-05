<script setup>
const router = useRouter()

const form = reactive({
  title: "",
  price: "",
  description: "",
  image: ""
})

async function createProduct() {

  await $fetch("https://fakestoreapi.com/products", {
    method: "POST",
    body: form
  })

  router.push("/")
}
</script>

<template>

<div class="max-w-2xl mx-auto p-8">

<h1 class="text-2xl font-bold mb-6">Create Product</h1>

<div class="space-y-4">

<input v-model="form.title" placeholder="Title" class="input"/>
<input v-model="form.price" placeholder="Price" class="input"/>
<input v-model="form.image" placeholder="Image URL" class="input"/>

<textarea v-model="form.description" placeholder="Description" class="input"/>

<button
  @click="createProduct"
  class="bg-green-700 text-white px-6 py-3 rounded-lg"
>
Create Product
</button>

</div>

</div>

</template>