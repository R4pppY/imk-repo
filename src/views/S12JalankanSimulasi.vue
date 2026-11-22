<template>
  <AppLayout
    :pageTitle="currentSimType === 'biner' ? 'Simulasi Konversi Biner' : 'Simulasi Gerbang Logika'"
    pageSubtitle="Eksperimen interaktif arsitektur sistem digital"
    backRoute="/simulasi"
  >
    <div class="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-fade-in pb-12 select-none sm:select-auto">
      <!-- Top Breadcrumbs & Back Button (HTA 1.2.1.4 & 1.2.2.4) -->
      <div class="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-100">
        <div class="flex items-center gap-1.5 overflow-hidden">
          <router-link to="/dashboard" class="hover:text-[#087cc1] transition-colors truncate">
            Dashboard
          </router-link>
          <span>/</span>
          <router-link to="/simulasi" class="hover:text-[#087cc1] transition-colors truncate">
            Daftar Simulasi
          </router-link>
          <span>/</span>
          <span class="text-slate-800 font-semibold truncate">
            {{ currentSimType === 'biner' ? 'Konversi Biner' : 'Gerbang Logika' }}
          </span>
        </div>

        <router-link to="/simulasi" class="text-xs font-semibold text-[#087cc1] hover:underline flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          <span>Kembali ke Simulasi</span>
        </router-link>
      </div>

      <!-- Tab Switcher between the two simulations -->
      <div class="flex p-1 rounded-2xl bg-slate-100 border border-slate-200/80 max-w-sm mx-auto">
        <button
          class="flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all min-h-[44px] flex items-center justify-center gap-2"
          :class="[
            currentSimType === 'biner'
              ? 'bg-white text-[#087cc1] shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          ]"
          @click="switchType('biner')"
        >
          <span>⌘</span>
          <span>Konversi Biner</span>
        </button>
        <button
          class="flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all min-h-[44px] flex items-center justify-center gap-2"
          :class="[
            currentSimType === 'gerbang-logika'
              ? 'bg-white text-[#087cc1] shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          ]"
          @click="switchType('gerbang-logika')"
        >
          <span>∧</span>
          <span>Gerbang Logika</span>
        </button>
      </div>

      <!-- ============================================================== -->
      <!-- SECTION 1: SIMULASI KONVERSI BINER (HTA 1.2.1) -->
      <!-- ============================================================== -->
      <div v-if="currentSimType === 'biner'" class="space-y-6">
        <!-- Collapsible Petunjuk Singkat (HTA 1.2.1.1) -->
        <div class="rounded-2xl border border-sky-200 bg-sky-50/70 overflow-hidden">
          <div class="p-4 flex items-center justify-between cursor-pointer" @click="showBinerGuide = !showBinerGuide">
            <div class="flex items-center gap-2.5">
              <span class="w-6 h-6 rounded-lg bg-[#087cc1] text-white flex items-center justify-center text-xs font-bold">i</span>
              <h4 class="text-xs sm:text-sm font-bold text-sky-950">
                Petunjuk Singkat Simulasi Konversi Biner
              </h4>
            </div>
            <button class="text-xs font-bold text-[#087cc1] px-2 py-1 rounded hover:bg-sky-100">
              {{ showBinerGuide ? 'Tutup Petunjuk' : 'Buka Petunjuk' }}
            </button>
          </div>
          <div v-if="showBinerGuide" class="px-4 pb-4 pt-1 text-xs text-sky-900 space-y-2 border-t border-sky-100">
            <p>1. Klik setiap kotak bit di bawah untuk mengubah nilainya antara <strong>0 (mati)</strong> dan <strong>1 (nyala)</strong>.</p>
            <p>2. Setiap posisi bit memiliki bobot perpangkatan 2: 128 (2⁷), 64 (2⁶), 32 (2⁵), 16 (2⁴), 8 (2³), 4 (2²), 2 (2¹), dan 1 (2⁰).</p>
            <p>3. Anda juga dapat mengetikkan angka desimal langsung (0-255) pada kotak input, sakelar biner akan otomatis menyesuaikan.</p>
          </div>
        </div>

        <!-- Interactive Direct Decimal Input matching Figma frame 39:732 -->
        <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <label class="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
            Masukkan Bilangan Desimal (0 - 255)
          </label>
          <div class="flex gap-3 items-center">
            <input
              type="number"
              min="0"
              max="255"
              :value="decimalValue"
              class="w-full px-4 py-3 text-lg font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#087cc1] focus:bg-white transition-all min-h-[44px]"
              @input="handleDecimalInput"
            />
            <Button variant="outline" size="md" @click="resetBiner">
              Reset
            </Button>
          </div>
        </div>

        <!-- 8-Bit Toggle Switches matching Figma frame 39:737 - 39:760 (HTA 1.2.1.2) -->
        <div class="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h4 class="text-sm font-bold text-slate-900">
              Representasi Biner 8-Bit (Klik untuk Toggle)
            </h4>
            <span class="text-xs text-slate-400 font-mono">MSB ➔ LSB</span>
          </div>

          <!-- 8 Bits Grid -->
          <div class="grid grid-cols-4 sm:grid-cols-8 gap-2.5 sm:gap-3">
            <div
              v-for="(bit, idx) in bits"
              :key="idx"
              class="flex flex-col items-center"
            >
              <!-- Weight Label -->
              <span class="text-[11px] font-bold text-slate-400 mb-1 font-mono">
                {{ bitWeights[idx] }}
              </span>

              <!-- Toggle Button (min 44x44px for touch accessibility) -->
              <button
                type="button"
                class="w-full aspect-square min-h-[48px] rounded-2xl flex flex-col items-center justify-center font-mono font-extrabold text-xl sm:text-2xl transition-all duration-200 border-2 active:scale-95 shadow-sm"
                :class="[
                  bit === 1
                    ? 'bg-[#087cc1] text-white border-sky-400 shadow-sky-500/30'
                    : 'bg-slate-50 text-slate-400 border-slate-200 hover:border-slate-300'
                ]"
                @click="toggleBit(idx)"
              >
                <span>{{ bit }}</span>
                <span class="text-[9px] font-sans font-semibold uppercase tracking-wider opacity-75">
                  {{ bit === 1 ? 'ON' : 'OFF' }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- Real-time Output Cards matching Figma frame 39:761 (HTA 1.2.1.2) -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <!-- Biner String -->
          <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm text-center">
            <p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">String Biner</p>
            <p class="text-2xl font-mono font-extrabold text-[#087cc1] tracking-widest truncate">
              {{ binaryString }}
            </p>
          </div>

          <!-- Desimal -->
          <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm text-center">
            <p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Nilai Desimal</p>
            <p class="text-2xl font-mono font-extrabold text-slate-900 truncate">
              {{ decimalValue }}
            </p>
          </div>

          <!-- Heksadesimal -->
          <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm text-center">
            <p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Heksadesimal</p>
            <p class="text-2xl font-mono font-extrabold text-emerald-600 truncate">
              0x{{ hexValue }}
            </p>
          </div>
        </div>

        <!-- Calculation Formula Step-by-Step matching Figma frame 39:764 -->
        <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <h4 class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Langkah Perhitungan Nilai Desimal:
          </h4>
          <p class="text-xs font-mono text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-100 overflow-x-auto leading-relaxed">
            {{ calculationSteps }} = <strong>{{ decimalValue }}</strong>
          </p>
          <p class="text-[11px] text-slate-400 mt-2">
            *Hasil penjumlahan dihitung dari setiap bit yang berstatus 1 dikalikan dengan bobot pangkat 2 masing-masing.
          </p>
        </div>

        <!-- Reset Button (HTA 1.2.1.3) -->
        <div class="flex justify-center pt-2">
          <Button variant="outline" size="md" @click="resetBiner">
            <template #prefix>
              <svg class="w-4 h-4 mr-1.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
            </template>
            Reset Nilai ke 0
          </Button>
        </div>
      </div>

      <!-- ============================================================== -->
      <!-- SECTION 2: SIMULASI GERBANG LOGIKA (HTA 1.2.2) -->
      <!-- ============================================================== -->
      <div v-else class="space-y-6">
        <!-- Collapsible Petunjuk Gerbang Logika (HTA 1.2.2.1) -->
        <div class="rounded-2xl border border-sky-200 bg-sky-50/70 overflow-hidden">
          <div class="p-4 flex items-center justify-between cursor-pointer" @click="showLogicGuide = !showLogicGuide">
            <div class="flex items-center gap-2.5">
              <span class="w-6 h-6 rounded-lg bg-[#087cc1] text-white flex items-center justify-center text-xs font-bold">i</span>
              <h4 class="text-xs sm:text-sm font-bold text-sky-950">
                Petunjuk Singkat Simulasi Gerbang Logika
              </h4>
            </div>
            <button class="text-xs font-bold text-[#087cc1] px-2 py-1 rounded hover:bg-sky-100">
              {{ showLogicGuide ? 'Tutup Petunjuk' : 'Buka Petunjuk' }}
            </button>
          </div>
          <div v-if="showLogicGuide" class="px-4 pb-4 pt-1 text-xs text-sky-900 space-y-2 border-t border-sky-100">
            <p>1. Pilih salah satu jenis gerbang logika: <strong>AND, OR, NOT, NAND, NOR, atau XOR</strong>.</p>
            <p>2. Tekan tombol input sakelar A dan B untuk mengganti status antara <strong>0 (False)</strong> dan <strong>1 (True)</strong>.</p>
            <p>3. Amati hasil output Q secara real-time dan perhatikan <strong>baris yang tersorot kuning/hijau</strong> pada tabel kebenaran (*truth table*).</p>
          </div>
        </div>

        <!-- Gate Selector Chips (AND, OR, NOT, NAND, NOR, XOR) -->
        <div class="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            Pilih Jenis Gerbang Logika Digital:
          </label>
          <div class="grid grid-cols-3 sm:grid-cols-6 gap-2">
            <button
              v-for="gate in ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR']"
              :key="gate"
              type="button"
              class="py-2.5 px-3 rounded-xl font-bold text-xs transition-all min-h-[44px] flex items-center justify-center"
              :class="[
                selectedGate === gate
                  ? 'bg-[#087cc1] text-white shadow-md shadow-sky-600/20'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
              ]"
              @click="selectedGate = gate"
            >
              {{ gate }}
            </button>
          </div>
        </div>

        <!-- Interactive Diagram & Switch Inputs matching HTA 1.2.2.2 -->
        <div class="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div class="flex flex-col sm:flex-row items-center justify-between gap-8">
            <!-- Left: Inputs A and B (Toggle Switches) -->
            <div class="space-y-4 w-full sm:w-auto">
              <!-- Input A Switch -->
              <div class="flex items-center justify-between sm:justify-start gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <span class="font-bold text-sm text-slate-800 w-16">Input A:</span>
                <button
                  type="button"
                  class="px-5 py-2.5 rounded-xl font-mono font-extrabold text-sm transition-all min-h-[44px] min-w-[70px] shadow-sm"
                  :class="[
                    inputA === 1
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                  ]"
                  @click="inputA = inputA === 1 ? 0 : 1"
                >
                  {{ inputA }} ({{ inputA === 1 ? 'HIGH' : 'LOW' }})
                </button>
              </div>

              <!-- Input B Switch (hidden if NOT gate) -->
              <div
                v-if="selectedGate !== 'NOT'"
                class="flex items-center justify-between sm:justify-start gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-200"
              >
                <span class="font-bold text-sm text-slate-800 w-16">Input B:</span>
                <button
                  type="button"
                  class="px-5 py-2.5 rounded-xl font-mono font-extrabold text-sm transition-all min-h-[44px] min-w-[70px] shadow-sm"
                  :class="[
                    inputB === 1
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                  ]"
                  @click="inputB = inputB === 1 ? 0 : 1"
                >
                  {{ inputB }} ({{ inputB === 1 ? 'HIGH' : 'LOW' }})
                </button>
              </div>
            </div>

            <!-- Center: Visual Gate Diagram -->
            <div class="flex flex-col items-center justify-center p-6 bg-slate-50/80 rounded-2xl border border-slate-200 w-full sm:w-56 text-center">
              <span class="text-xs font-mono text-slate-400 mb-1">SIMBOL LOGIKA</span>
              <div class="text-3xl font-extrabold text-[#087cc1] py-2">
                {{ selectedGate }}
              </div>
              <p class="text-[11px] text-slate-500 font-mono">
                {{ getGateFormula() }}
              </p>
            </div>

            <!-- Right: Real-Time Output Q Result -->
            <div class="flex flex-col items-center justify-center p-6 rounded-2xl border-2 w-full sm:w-44 text-center transition-all duration-300"
              :class="[
                outputQ === 1
                  ? 'bg-emerald-50 border-emerald-400 shadow-md shadow-emerald-600/10'
                  : 'bg-slate-50 border-slate-200'
              ]"
            >
              <span class="text-xs font-bold uppercase tracking-wider mb-1" :class="outputQ === 1 ? 'text-emerald-700' : 'text-slate-400'">
                Output (Q)
              </span>
              <span class="text-4xl font-extrabold font-mono" :class="outputQ === 1 ? 'text-emerald-600' : 'text-slate-400'">
                {{ outputQ }}
              </span>
              <span class="mt-1 text-xs font-semibold px-2 py-0.5 rounded-full"
                :class="outputQ === 1 ? 'bg-emerald-200/60 text-emerald-800' : 'bg-slate-200 text-slate-600'"
              >
                {{ outputQ === 1 ? 'AKTIF (1)' : 'NON-AKTIF (0)' }}
              </span>
            </div>
          </div>
        </div>

        <!-- Truth Table with Active Row Highlight matching Figma HTA 1.2.2.2 -->
        <div class="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h4 class="text-sm font-bold text-slate-900">
                Tabel Kebenaran (Truth Table) - Gerbang {{ selectedGate }}
              </h4>
              <p class="text-xs text-slate-400">
                Baris yang disorot menunjukkan kondisi input dan output yang sedang aktif.
              </p>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr class="bg-slate-100 text-slate-700 border-b border-slate-200">
                  <th class="py-2.5 px-4 font-bold">Input A</th>
                  <th v-if="selectedGate !== 'NOT'" class="py-2.5 px-4 font-bold">Input B</th>
                  <th class="py-2.5 px-4 font-bold text-[#087cc1]">Output Q</th>
                  <th class="py-2.5 px-4 font-sans font-semibold text-slate-500">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(row, idx) in currentTruthTable"
                  :key="idx"
                  class="border-b border-slate-100 transition-colors"
                  :class="[
                    isRowActive(row)
                      ? 'bg-amber-100 font-bold text-amber-950 border-amber-300 ring-1 ring-amber-300'
                      : 'hover:bg-slate-50 text-slate-700'
                  ]"
                >
                  <td class="py-2.5 px-4">{{ row.a }}</td>
                  <td v-if="selectedGate !== 'NOT'" class="py-2.5 px-4">{{ row.b }}</td>
                  <td class="py-2.5 px-4 text-base font-extrabold" :class="row.q === 1 ? 'text-emerald-600' : 'text-slate-400'">
                    {{ row.q }}
                  </td>
                  <td class="py-2.5 px-4 font-sans text-[11px]">
                    <span v-if="isRowActive(row)" class="px-2 py-0.5 rounded-full bg-amber-500 text-white font-bold">
                      Sedang Aktif ◀
                    </span>
                    <span v-else class="text-slate-400">-</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Reset Button (HTA 1.2.2.3) -->
        <div class="flex justify-center pt-2">
          <Button variant="outline" size="md" @click="resetLogic">
            <template #prefix>
              <svg class="w-4 h-4 mr-1.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
            </template>
            Reset Sakelar ke Awal
          </Button>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppLayout from '../components/AppLayout.vue'
import Button from '../components/Button.vue'

const route = useRoute()
const router = useRouter()

const currentSimType = computed(() => {
  return route.params.type === 'gerbang-logika' ? 'gerbang-logika' : 'biner'
})

function switchType(type) {
  router.push(`/simulasi/${type}`)
}

// -------------------------------------------------------------
// LOGIC FOR KONVERSI BINER
// -------------------------------------------------------------
const showBinerGuide = ref(true)
const bitWeights = [128, 64, 32, 16, 8, 4, 2, 1]
// Default bits (e.g. 10000000 as in Figma frame 39:738)
const bits = ref([1, 0, 0, 0, 0, 0, 0, 0])

const decimalValue = computed(() => {
  return bits.value.reduce((acc, bit, idx) => acc + bit * bitWeights[idx], 0)
})

const binaryString = computed(() => {
  return bits.value.join('')
})

const hexValue = computed(() => {
  return decimalValue.value.toString(16).toUpperCase().padStart(2, '0')
})

const calculationSteps = computed(() => {
  const parts = bits.value.map((b, i) => `${b} × ${bitWeights[i]}`)
  return parts.join(' + ')
})

function toggleBit(index) {
  bits.value[index] = bits.value[index] === 1 ? 0 : 1
}

function handleDecimalInput(e) {
  let val = parseInt(e.target.value, 10)
  if (isNaN(val)) val = 0
  if (val < 0) val = 0
  if (val > 255) val = 255

  // Convert decimal to 8 bits
  const newBits = []
  for (let i = 7; i >= 0; i--) {
    newBits.unshift((val >> i) & 1)
  }
  bits.value = newBits.reverse()
}

function resetBiner() {
  bits.value = [0, 0, 0, 0, 0, 0, 0, 0]
}

// -------------------------------------------------------------
// LOGIC FOR GERBANG LOGIKA
// -------------------------------------------------------------
const showLogicGuide = ref(true)
const selectedGate = ref('AND')
const inputA = ref(1)
const inputB = ref(0)

const outputQ = computed(() => {
  const a = inputA.value
  const b = inputB.value

  switch (selectedGate.value) {
    case 'AND':
      return (a === 1 && b === 1) ? 1 : 0
    case 'OR':
      return (a === 1 || b === 1) ? 1 : 0
    case 'NOT':
      return a === 1 ? 0 : 1
    case 'NAND':
      return !(a === 1 && b === 1) ? 1 : 0
    case 'NOR':
      return !(a === 1 || b === 1) ? 1 : 0
    case 'XOR':
      return (a !== b) ? 1 : 0
    default:
      return 0
  }
})

function getGateFormula() {
  switch (selectedGate.value) {
    case 'AND': return 'Q = A · B'
    case 'OR': return 'Q = A + B'
    case 'NOT': return 'Q = ¬A'
    case 'NAND': return 'Q = ¬(A · B)'
    case 'NOR': return 'Q = ¬(A + B)'
    case 'XOR': return 'Q = A ⊕ B'
    default: return ''
  }
}

const currentTruthTable = computed(() => {
  if (selectedGate.value === 'NOT') {
    return [
      { a: 0, q: 1 },
      { a: 1, q: 0 }
    ]
  }

  const combinations = [
    { a: 0, b: 0 },
    { a: 0, b: 1 },
    { a: 1, b: 0 },
    { a: 1, b: 1 }
  ]

  return combinations.map(c => {
    let q = 0
    switch (selectedGate.value) {
      case 'AND': q = (c.a === 1 && c.b === 1) ? 1 : 0; break
      case 'OR': q = (c.a === 1 || c.b === 1) ? 1 : 0; break
      case 'NAND': q = !(c.a === 1 && c.b === 1) ? 1 : 0; break
      case 'NOR': q = !(c.a === 1 || c.b === 1) ? 1 : 0; break
      case 'XOR': q = (c.a !== c.b) ? 1 : 0; break
    }
    return { ...c, q }
  })
})

function isRowActive(row) {
  if (selectedGate.value === 'NOT') {
    return row.a === inputA.value
  }
  return row.a === inputA.value && row.b === inputB.value
}

function resetLogic() {
  inputA.value = 0
  inputB.value = 0
}
</script>
