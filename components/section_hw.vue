<template>
    <section class="category">
    <div class="section-title">
      <h2>Hardware</h2> <button  @click="showSection"> Zobrazit sekci </button>
    </div>

    <div class="game-grid" v-if="showGrid">
      <div v-for="hwlist in store.hw" :key="hwlist.id">
      <div class="game-card">
      <div class="hw-grid-view" v-if="showgridview">
        <img src="..\src\hw\ps1.png" alt="Resident Evil 2">
        
        <div class="game-content">
          <h3>{{ hwlist.name }}</h3>

          <div class="price"><p>Nákupní cena</p>{{ hwlist.buy_price }} Kč</div>
            <p class="hwinfo">{{ hwlist.note }}</p>
          <div class="accesories">
           
          <ul>
            <li>Verze: {{ hwlist.version }}</li>
          </ul>
          </div>      
         
        </div>
      </div>
      
         
      </div>

    
</div>
    </div>
  </section>
</template>

<script>

import { onMounted } from 'vue';
import { useGameStore } from '../src/stores/db.js';

  export default{
    data () {
      return {
        showGrid: true,
        showHwDetail: false,
        showgridview: true
      }
    },
     setup (){
      const store = useGameStore();

  onMounted(() => {
      store.loadHardware();
  });
     return {
      store
    }
  },
    computed: {
      showSection(){
        this.showGrid = !this.showGrid;
        if(this.showGrid)
      {
        this.showHwDetail = false;
        this.showgridview = true;
      }
      },
      showDetails(){
        this.showHwDetail = !this.showHwDetail;
        this.showgridview = !this.showgridview;
      }
    }
  }
</script>

