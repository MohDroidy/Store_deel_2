<template>
  <h1>Nieuw product toevoegen</h1>
  <GroceryForm :grocery="grocery" @submit="handleCreate" />
</template>

<script setup>
import { useRouter } from 'vue-router';
import { addGrocery } from '../store.js';
import GroceryForm from '../components/GroceryForm.vue';

const router = useRouter();

const grocery = {
  name: '',
  price: 0,
  amount: 0
};

const handleCreate = (newGrocery) => {
  addGrocery(newGrocery);
  router.push('/');
};
</script>
