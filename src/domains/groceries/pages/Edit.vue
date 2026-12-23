<template>
  <h1>Product bewerken</h1>
  <GroceryForm :grocery="grocery" @submit="handleUpdate" />
</template>


<script setup>
import { useRoute, useRouter } from 'vue-router';
import { getGroceryById, updateGrocery } from '../store.js';
import GroceryForm from '../components/GroceryForm.vue';

const route = useRoute();
const router = useRouter();

const grocery = getGroceryById(route.params.id);

const handleUpdate = (updatedGrocery) => {
  updateGrocery(updatedGrocery);
  router.push('/');
};
</script>
