<template>
  <section
    ref="heroRef"
    class="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    <!-- Animated Background Gradient -->
    <div class="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-purple-500/20 to-pink-500/20 dark:from-primary-900/30 dark:via-purple-900/30 dark:to-pink-900/30" />
    
    <!-- Floating Elements -->
    <div ref="floatingElements" class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="floating-circle absolute top-1/4 left-1/4 w-48 h-48 md:w-64 md:h-64 bg-primary-500/10 rounded-full blur-3xl" />
      <div class="floating-circle absolute top-1/3 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div class="floating-circle absolute bottom-1/4 left-1/3 w-56 h-56 md:w-80 md:h-80 bg-pink-500/10 rounded-full blur-3xl" />
    </div>

    <!-- Content -->
    <div class="container-custom relative z-10 px-6">
      <div class="text-center max-w-4xl mx-auto">
        <!-- Profile Image -->
        <div ref="profileRef" class="mb-8 opacity-0 flex justify-center">
          <div class="profile-image-container relative">
            <!-- Animated Gradient Border -->
            <div class="absolute inset-0 rounded-full animate-gradient-rotate">
              <div class="absolute inset-0 rounded-full bg-gradient-to-br from-primary-500 via-purple-500 via-pink-500 to-primary-500 blur-md opacity-75"></div>
            </div>
            
            <!-- Pulsing Glow Effect -->
            <div class="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full blur-2xl opacity-40 animate-pulse-slow"></div>
            
            <!-- Image Container with Border -->
            <div class="relative p-1">
              <div class="w-56 h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-white dark:border-dark-800 shadow-2xl cursor-hover-target hover:scale-110 transition-transform duration-300 bg-white dark:bg-dark-800">
                <!-- Placeholder/Avatar - Replace src with your image path -->
                <img
                  :src="profileImageSrc"
                  alt="Sebastian Wagner"
                  class="w-full h-full object-cover"
                  style="object-position: center 30%;"
                  @error="handleImageError"
                />
              </div>
              
              <!-- Status Badge (optional) -->
              <div class="absolute bottom-3 right-3 md:bottom-4 md:right-4 w-7 h-7 md:w-8 md:h-8 bg-green-500 border-4 border-white dark:border-dark-800 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        <!-- Name with Typewriter Animation -->
        <h1 ref="nameRef" class="mb-6 text-center">
          <span class="text-3xl md:text-8xl font-bold">
            {{ displayedText }}
          </span>
          <span 
            ref="cursorRef"
            class="text-3xl md:text-8xl font-bold text-primary-500"
          >|</span>
        </h1>

        <!-- Role -->
        <div ref="roleRef" class="mb-4 opacity-0">
          <p class="text-lg md:text-3xl text-dark-600 dark:text-dark-400 font-medium">
            Software Engineer
          </p>
        </div>

        <!-- Tagline -->
        <div ref="taglineRef" class="mb-12 opacity-0">
          <p class="text-base md:text-xl text-dark-500 dark:text-dark-500 italic">
            Lösungsorientiert entwickeln. Zuverlässig liefern.
          </p>
        </div>

        <!-- CTA Buttons -->
        <div ref="ctaRef" class="flex flex-wrap gap-4 justify-center opacity-0">
          <a
            href="#projects"
            class="btn btn-primary cursor-hover-target"
          >
            Projekte ansehen
          </a>
          <router-link
            to="/contact"
            class="btn btn-outline cursor-hover-target"
          >
            Kontakt aufnehmen
          </router-link>
        </div>

        <!-- Scroll Indicator -->
        <div ref="scrollIndicatorRef" class="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-0">
          <div class="flex flex-col items-center gap-2 cursor-hover-target">
            <svg
              class="w-6 h-6 animate-bounce text-dark-500 dark:text-dark-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Wavy Divider to About Section -->
    <WaveDivider color="light" />
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import WaveDivider from '@/components/WaveDivider.vue'

const heroRef = ref<HTMLElement | null>(null)
const profileRef = ref<HTMLElement | null>(null)
const nameRef = ref<HTMLElement | null>(null)
const cursorRef = ref<HTMLElement | null>(null)
const roleRef = ref<HTMLElement | null>(null)
const taglineRef = ref<HTMLElement | null>(null)
const ctaRef = ref<HTMLElement | null>(null)
const scrollIndicatorRef = ref<HTMLElement | null>(null)
const floatingElements = ref<HTMLElement | null>(null)

const profileImageSrc = '/profile.jpg'
const fullName = 'Hallo, ich bin Sebastian Wagner'
const displayedText = ref('')
const isTypingComplete = ref(false)

// Handle image error - show fallback avatar
const handleImageError = (e: Event) => {
  const target = e.target as HTMLImageElement
  // Create a nice gradient avatar as fallback
  target.style.display = 'none'
  const parent = target.parentElement
  if (parent) {
    parent.innerHTML = `
      <div class="w-full h-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
        <span class="text-5xl md:text-6xl font-bold text-white">SW</span>
      </div>
    `
  }
}

onMounted(() => {
  // Initial animation timeline
  const tl = gsap.timeline({ delay: 0.5 })

  // Animate profile image
  if (profileRef.value) {
    tl.to(profileRef.value, {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      ease: 'back.out(1.7)'
    })
  }

  // Typewriter effect for name
  let charIndex = 0
  const typeSpeed = 80 // milliseconds per character
  
  const typeWriter = () => {
    if (charIndex < fullName.length) {
      displayedText.value += fullName.charAt(charIndex)
      charIndex++
      setTimeout(typeWriter, typeSpeed)
    } else {
      // Mark typing as complete
      isTypingComplete.value = true
      
      // Stop cursor blinking after typing is done
      setTimeout(() => {
        if (cursorRef.value) {
          // Kill the blinking animation first
          gsap.killTweensOf(cursorRef.value)
          
          // Then fade out the cursor
          gsap.to(cursorRef.value, {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out'
          })
        }
      }, 300)
    }
  }
  
  // Start typewriter after profile image animation
  setTimeout(() => {
    typeWriter()
    
    // Blinking cursor animation
    if (cursorRef.value) {
      gsap.to(cursorRef.value, {
        opacity: 0,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      })
    }
  }, 1300)

  // Animate role
  if (roleRef.value) {
    tl.to(roleRef.value, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.3')
  }

  // Animate tagline
  if (taglineRef.value) {
    tl.to(taglineRef.value, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.4')
  }

  // Animate CTA buttons
  if (ctaRef.value) {
    tl.to(ctaRef.value, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.3')
  }

  // Animate scroll indicator
  if (scrollIndicatorRef.value) {
    tl.to(scrollIndicatorRef.value, {
      opacity: 1,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.3')
  }

  // Floating elements animation
  if (floatingElements.value) {
    const circles = floatingElements.value.querySelectorAll('.floating-circle')
    circles.forEach((circle, index) => {
      gsap.to(circle, {
        y: 30,
        x: 20,
        duration: 4 + index,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
    })
  }

  // Parallax effect on mouse move
  const handleMouseMove = (e: MouseEvent) => {
    if (!floatingElements.value) return
    
    const { clientX, clientY } = e
    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2
    
    const deltaX = (clientX - centerX) / centerX
    const deltaY = (clientY - centerY) / centerY

    gsap.to(floatingElements.value, {
      x: deltaX * 50,
      y: deltaY * 50,
      duration: 2,
      ease: 'power2.out'
    })
  }

  window.addEventListener('mousemove', handleMouseMove)
})
</script>

<style scoped>
.text-reveal span {
  display: inline-block;
  transform: translateY(100%);
  opacity: 0;
}

/* Animated gradient rotation for profile border */
@keyframes gradient-rotate {
  0% {
    transform: rotate(0deg) scale(1.15);
  }
  50% {
    transform: rotate(180deg) scale(1.2);
  }
  100% {
    transform: rotate(360deg) scale(1.15);
  }
}

.animate-gradient-rotate {
  animation: gradient-rotate 8s linear infinite;
}

/* Slower pulse animation */
@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.4;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.05);
  }
}

.animate-pulse-slow {
  animation: pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>

