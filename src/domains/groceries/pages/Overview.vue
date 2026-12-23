<template>
  <h1>Boodschappenlijst</h1>
  <GroceryTable :groceries="groceries" />
</template>

<script setup>
import { getAllGroceries } from '../store.js';
import GroceryTable from '../components/GroceryTable.vue';

const groceries = getAllGroceries;
</script>
