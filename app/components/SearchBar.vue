<script setup>
const query = ref("")
const router = useRouter()

function search(){
  router.push(`/search?q=${query.value}`)
}
</script>

<template>
<div class="flex gap-2">

<input
v-model="query"
placeholder="Search products..."
class="border rounded-lg px-4 py-2 w-full"
/>

<button
@click="search"
class="bg-green-700 text-white px-4 rounded-lg"
>
Search
</button>

</div>
</template>