<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="bg-white p-8 rounded-lg shadow-lg max-w-md">
      <h1 class="text-3xl font-bold text-green-600 mb-4">✅ Vue funktioniert!</h1>
      <p class="text-gray-700 mb-4">Wenn du diese Nachricht siehst, funktioniert Vue.js korrekt.</p>
      
      <div class="space-y-2">
        <p class="text-sm"><strong>Tailwind CSS:</strong> <span class="text-blue-500">✓ Geladen</span></p>
        <p class="text-sm"><strong>Router:</strong> <span class="text-purple-500">✓ Aktiv</span></p>
      </div>

      <div class="mt-6">
        <router-link to="/" class="text-blue-500 hover:underline">← Zurück zur Hauptseite</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
console.log('✅ Test.vue loaded successfully')
</script>

