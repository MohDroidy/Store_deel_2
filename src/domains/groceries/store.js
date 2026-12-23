import { ref, computed } from 'vue';

// State
const groceries = ref([
  { id: 1, name: 'Rijst', price: 1.00, amount: 0 },
  { id: 2, name: 'Broccoli', price: 0.99, amount: 0 },
  { id: 3, name: 'Koekjes', price: 1.20, amount: 0 },
  { id: 4, name: 'Noten', price: 2.99, amount: 0 }
]);


let nextId = 5;

// Getters
export const getAllGroceries = computed(() => groceries.value);

export const getGroceryById = (id) =>
  computed(() => groceries.value.find((grocery) => grocery.id == id));

// Actions
export const addGrocery = (grocery) => {
  groceries.value.push({
    ...grocery,
    id: nextId++
  });
};

export const updateGrocery = (updatedGrocery) => {
  const index = groceries.value.findIndex((g) => g.id == updatedGrocery.id);
  groceries.value[index] = { ...updatedGrocery };
};

export const removeGrocery = (id) => {
  groceries.value = groceries.value.filter((grocery) => grocery.id != id);
};
