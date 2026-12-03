<script setup>
const message = 'vue'
const name = 'Nucleon'
const date = new Date()
const year = date.getFullYear()
</script>

<template>
  <main>
    <h1>Hello, {{ message }}</h1>
  </main>
  <footer>
    <p>© {{ name }} {{ year }}</p></footer>
</template>

<style scoped>
* {
  font-family: Verdana, Geneva, Tahoma, sans-serif;
}
h1 {
  font-weight: bold;
  text-align: center;
  /* color: white; */
}
footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100vw;
  text-align: center;
}
</style>
