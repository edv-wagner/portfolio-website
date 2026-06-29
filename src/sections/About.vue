<template>
  <section id="about" ref="sectionRef" class="relative">
    <!-- Bio Section -->
    <div class="section bg-dark-50 dark:bg-dark-900 py-12 md:py-32">
      <div class="container-custom">
      <!-- Section Title -->
      <div ref="titleRef" class="text-center mb-16 opacity-0">
        <h2 class="text-3xl md:text-6xl font-bold mb-4">
          Über <span class="gradient-text-primary">Mich</span>
        </h2>
      </div>

      <!-- Bio -->
      <div ref="bioRef" class="max-w-4xl mx-auto mb-20 opacity-0">
        <div class="glass p-8 md:p-12 rounded-2xl space-y-10">
          
          <!-- Wer ich bin -->
          <div>
            <h3 class="text-xl md:text-2xl font-bold mb-4">👋 Hi, </h3>
            <div class="space-y-4 text-base md:text-lg text-dark-700 dark:text-dark-300">
              <p>
                ich bin Sebastian. IT hat mich schon immer fasziniert, egal ob Software, Server oder Netzwerke.
              </p>
              <p>
                Besonders die <strong>Softwareentwicklung</strong> begeistert mich, weil ich gerne eigene Lösungen umsetze und technische Abläufe bis ins Detail verstehen möchte. Dabei übernehme ich gerne <strong>End-to-End Verantwortung</strong>: von der ersten Idee über Konzeption und Umsetzung bis zum Go-live und laufenden Support.
              </p>
              <p>
                Was mir besonders Spaß macht, ist das Ausdenken und Entwerfen von Lösungen für konkrete Probleme. Den gesamten Weg von A bis Z zu begleiten und am Ende zu sehen, dass etwas wirklich funktioniert und genutzt wird, ist für mich der schönste Teil der Arbeit.
              </p>
              <p>
                Ich lerne gerne dazu, probiere Neues aus und vertiefe mein Wissen durch praktische Projekte und Experimente in meiner eigenen Laborumgebung.
              </p>
            </div>
          </div>

          <!-- Was mir wichtig ist -->
          <div>
            <h3 class="text-xl md:text-2xl font-bold mb-6">💡 Was mir wichtig ist</h3>
            <div class="grid md:grid-cols-2 gap-6">
              <div
                v-for="(highlight, index) in highlights"
                :key="index"
                :class="[
                  'flex items-start gap-4 p-4 rounded-lg bg-white/50 dark:bg-dark-800/50',
                  index % 2 === 1 ? 'flex-row-reverse md:flex-row' : ''
                ]"
              >
                <div class="text-2xl md:text-3xl flex-shrink-0">{{ highlight.icon }}</div>
                <div>
                  <h4 class="text-sm md:text-base font-semibold mb-1">{{ highlight.title }}</h4>
                  <p class="text-xs md:text-sm text-dark-600 dark:text-dark-400">{{ highlight.description }}</p>
                </div>
              </div>
            </div>
          </div>
        
        </div>
      </div>
      </div>
    </div>

    <!-- Wavy Divider to Experience Section -->
    <WaveDivider color="white" />
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import WaveDivider from '@/components/WaveDivider.vue'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const titleRef = ref<HTMLElement | null>(null)
const bioRef = ref<HTMLElement | null>(null)

const highlights = [
  {
    icon: '🧩',
    title: 'Struktur & Verständlichkeit',
    description: 'Software soll nachvollziehbar sein, vor allem für diejenigen, die später damit arbeiten. Klarheit schlägt Komplexität.'
  },
  {
    icon: '🤝',
    title: 'Kommunikation & Teamarbeit',
    description: 'Ich arbeite gerne offen, direkt und im Austausch mit dem Team. Gute Zusammenarbeit entsteht, wenn man gut kommuniziert, Fragen klärt und sich gegenseitig unterstützt.'
  },
  {
    icon: '🛡️',
    title: 'Moderne Technologien',
    description: 'Mit besonderem Fokus auf den Sicherheitsaspekt: von API-Design über Cloud-Infrastruktur bis zu Security Best Practices.'
  },
  {
    icon: '🚀',
    title: 'Praxisorientierte Lösungen',
    description: 'Ich entwickle Systeme, die im echten Betrieb funktionieren, wartbar sind und einen langfristigen Nutzen bringen.'
  }
]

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

  // Bio animation
  if (bioRef.value) {
    gsap.to(bioRef.value, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: bioRef.value,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })
  }
})
</script>

