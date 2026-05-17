<template>
    <section class="dashboard">

    <div class="stat-card">
      <span class="stat-title">PlayStation 1</span>
      <span class="stat-value">{{ store.counts.ps1 }} her</span>
      <span class="stat-value-platform">{{ store.values.ps1 }} Kč</span>
    </div>

    <div class="stat-card">
      <span class="stat-title">PlayStation 2</span>
      <span class="stat-value">{{ store.counts.ps2 }} her</span>
      <span class="stat-value-platform">{{ store.values.ps2 }} Kč</span>
    </div>

    <div class="stat-card">
      <span class="stat-title">PlayStation 4</span>
      <span class="stat-value">{{ store.counts.ps4 }} her</span>
      <span class="stat-value-platform">{{ store.values.ps4 }} Kč</span>
    </div>

    <div class="stat-card">
      <span class="stat-title">PlayStation Portable</span>
      <span class="stat-value">{{ store.counts.psp }} her</span>
      <span class="stat-value-platform">{{ store.values.psp }} Kč</span>
    </div>

    <div class="stat-card">
      <span class="stat-title">Xbox 360</span>
      <span class="stat-value">{{ store.counts.xbox360 }} her</span>
      <span class="stat-value-platform">{{ store.values.xbox360 }} Kč</span>
    </div>

    <div class="stat-card">
      <span class="stat-title">Nintendo Switch</span>
      <span class="stat-value">{{ store.counts.switch }} her</span>
      <span class="stat-value-platform">{{ store.values.switch }} Kč</span>
    </div>

    <div class="stat-card">
      <span class="stat-title">Nintendo DS</span>
      <span class="stat-value">{{ store.counts.nds }} her</span>
      <span class="stat-value-platform">{{ store.values.nds }} Kč</span>
    </div>

    <div class="stat-card">
      <span class="stat-title">Hardware</span>
      <span class="stat-value">5 kusů</span>
    </div>

    <div class="stat-card total">
      <span class="stat-title">Celková hodnota sbírky {{ hwValueOutput }}</span>
      <span class="stat-value">{{ store.totalValue }} Kč + {{ store.hwTotalValue }} Kč</span>
    </div>

  </section>
</template> 

<script>

import { onMounted } from 'vue';
import { useGameStore } from '../src/stores/db.js';

  export default{
    data() {
      return {
        hwValueOutput: 0
    }
  },
    setup (){
      const store = useGameStore();

  onMounted(() => {
      store.countGames("ps1");
      store.countGames("ps2");
      store.countGames("ps4");
      store.countGames("psp");
      store.countGames("xbox360");
      store.countGames("switch");
      store.countGames("nds");
      store.totalValue();
      store.hwTotalValue();
      store.valuesByPlatform("ps1");
      store.valuesByPlatform("ps2");
      store.valuesByPlatform("ps4");
      store.valuesByPlatform("psp");
      store.valuesByPlatform("xbox360");
      store.valuesByPlatform("switch");
      store.valuesByPlatform("nds");
  });
     return {
      store
    }
  },
  computed: {
       showSection()
    {
      this.showGrid = !this.showGrid;
    }
  }
}

</script>