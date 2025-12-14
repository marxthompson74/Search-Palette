<template>
<div class="container">
  <div class="card">
    <div class="header">
      <div class="brand">
        <div class="title">Command Palette Search</div>
        <div class="subtitle">
          Press <span class="kbd">Ctrl</span> + <span class="kbd">K</span> (or <span class="kbd">Cmd</span> + <span class="kbd">K</span>)
        </div>
      </div>

      <nav class="nav">
        <RouterLink class="pill" to="/">Home</RouterLink>
        <RouterLink class="pill" to="/reports">Reports</RouterLink>
        <RouterLink class="pill" to="/settings">Settings</RouterLink>
        <span class="pill small">Tip: also press <span class="kbd">/</span></span>
      </nav>
    </div>

    <div class="content">
      <RouterView />
    </div>
  </div>

  <!-- Global search palette -->
  <AppSearchPalette />
</div>
</template>

<script setup lang="ts">
import AppSearchPalette from "./components/AppSearchPalette.vue";
</script>
