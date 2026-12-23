<template>
  <form @submit.prevent="submitForm">
    <div>
      <label for="name">Product:</label>
      <input id="name" type="text" v-model="formData.name" required />
    </div>

    <div>
      <label for="price">Prijs:</label>
      <input id="price" type="number" step="0.01" min="0" v-model.number="formData.price" required />
    </div>

    <div>
      <label for="amount">Hoeveelheid:</label>
      <input id="amount" type="number" min="0" v-model.number="formData.amount" required />
    </div>

    <button type="submit">Opslaan</button>
  </form>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  grocery: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['submit']);

const formData = ref({ ...props.grocery });

const submitForm = () => {
  emit('submit', { ...formData.value });
};
</script>

<style scoped>
form div {
  margin-bottom: 10px;
}
label {
  display: inline-block;
  width: 100px;
}
</style>
