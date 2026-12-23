<template>
  <table id="table">
    <thead>
      <tr>
        <th>Product</th>
        <th>Prijs</th>
        <th>Hoeveelheid</th>
        <th>Subtotaal</th>
        <th>Acties</th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="product in groceries" :key="product.id">
        <td>{{ product.name }}</td>
        <td class="price">{{ product.price.toFixed(2) }}</td>
        <td>
          <input type="number" v-model.number="product.amount" min="0" />
        </td>
        <td class="price">{{ (product.price * product.amount).toFixed(2) }}</td>
        <td>
          <RouterLink :to="`/edit/${product.id}`">Edit</RouterLink> |
          <button @click="removeGrocery(product.id)">Delete</button>
        </td>
      </tr>
    </tbody>

    <tfoot>
      <tr>
        <th colspan="3">Totaal</th>
        <td class="price">{{ totalCost.toFixed(2) }}</td>
        <td></td>
      </tr>
    </tfoot>
  </table>
</template>

<script setup>
import { computed } from 'vue';
import { removeGrocery } from '../store.js';

const props = defineProps({
  groceries: {
    type: Array,
    required: true
  }
});

const totalCost = computed(() => {
  return props.groceries.reduce((total, product) => {
    return total + product.price * product.amount;
  }, 0);
});
</script>

<style scoped>
table {
  border-collapse: collapse;
}
td, th {
  border: 1px solid #888;
  padding: 10px;
}
th {
  text-align: left;
}
.price {
  text-align: right;
}
</style>
