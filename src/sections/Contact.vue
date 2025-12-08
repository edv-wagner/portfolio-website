<template>
  <section id="contact" ref="sectionRef" class="section bg-dark-50 dark:bg-dark-900 py-12 md:py-32">
    <div class="container-custom">
      <!-- Section Title -->
      <div ref="titleRef" class="text-center mb-16 opacity-0">
        <h2 class="text-3xl md:text-6xl font-bold mb-4">
          Kontakt <span class="gradient-text-primary">aufnehmen</span>
        </h2>
        <p class="text-dark-600 dark:text-dark-400 text-base md:text-lg max-w-2xl mx-auto">
          Ich freue mich auf deine Nachricht
        </p>
      </div>

      <div class="max-w-4xl mx-auto">
        <!-- Contact Info -->
        <div ref="contactInfoRef" class="opacity-0">
          <h3 class="text-xl md:text-2xl font-bold mb-8 text-center">Kontaktinformationen</h3>
          <div class="grid grid-cols-2 gap-4 md:gap-6">
            <!-- Email Card -->
            <a
              href="mailto:swagner@edv-wagner.com"
              class="glass p-4 md:p-8 rounded-2xl hover:scale-[1.02] transition-all duration-300 cursor-hover-target group"
            >
              <div class="flex flex-col items-center text-center">
                <div class="text-3xl md:text-5xl mb-2 md:mb-4 transition-transform duration-300 group-hover:scale-110">📧</div>
                <h4 class="text-base md:text-xl font-bold mb-1 md:mb-2">E-Mail</h4>
                <p class="text-primary-500 hover:underline break-all text-xs md:text-base">
                  swagner@edv-wagner.com
                </p>
              </div>
            </a>

            <!-- LinkedIn Card -->
            <a
              href="https://linkedin.com/in/sebastian-wagner-3b332025a/"
              target="_blank"
              rel="noopener"
              class="glass p-4 md:p-8 rounded-2xl hover:scale-[1.02] transition-all duration-300 cursor-hover-target group"
            >
              <div class="flex flex-col items-center text-center">
                <div class="text-3xl md:text-5xl mb-2 md:mb-4 transition-transform duration-300 group-hover:scale-110">💼</div>
                <h4 class="text-base md:text-xl font-bold mb-1 md:mb-2">LinkedIn</h4>
                <p class="text-primary-500 hover:underline text-xs md:text-base">
                  linkedin.com/in/sebastian-wagner
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const titleRef = ref<HTMLElement | null>(null)
const contactInfoRef = ref<HTMLElement | null>(null)

onMounted(() => {
  // Title animation
  if (titleRef.value) {
    gsap.to(titleRef.value, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: titleRef.value,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })
  }

  // Contact info animation
  if (contactInfoRef.value) {
    gsap.to(contactInfoRef.value, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: contactInfoRef.value,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })
  }
})
</script>

