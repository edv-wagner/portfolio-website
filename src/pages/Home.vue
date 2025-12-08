<template>
  <div class="home-page overflow-x-hidden">
    <!-- Navbar -->
    <Navbar />

    <!-- Hero Section -->
    <Hero />

    <!-- About Section -->
    <About />

    <!-- Experience Section -->
    <Experience />

    <!-- Projects Section -->
    <Projects />

    <!-- Tech Stack Section -->
    <TechStack />

    <!-- Contact Section -->
    <Contact />

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
import Hero from '@/sections/Hero.vue'
import About from '@/sections/About.vue'
import Experience from '@/sections/Experience.vue'
import Projects from '@/sections/Projects.vue'
import TechStack from '@/sections/TechStack.vue'
import Contact from '@/sections/Contact.vue'
</script>

