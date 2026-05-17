<template>
    <section class="category">
    <div class="section-title">
      <h2>Xbox 360</h2> <button  @click="showSection"> Zobrazit sekci </button>
    </div>
    <div class="game-grid" v-if="showGrid">
      <div v-for="game in store.games.xbox360" :key="game.id" >
      <div v-if="game.platform=='ps1'" class="game-card">
       <img :src="`/covers/${game.cover}.jpeg`" :alt="game.title">
        
        <div class="game-content">
          <h3>{{ game.title }}</h3>

          <div class="price"><p>Nákupní cena</p>{{ game.buy_price }} Kč</div>

          <p class="note">
            {{ game.note }}
          </p>
          <div class="foto">Fotografie<img v-if="game.photo_storage==protondrive" src="..\src\img\protondrive.png" /></div>
         

          <div class="comdiv"> <label class="completed">
            <input type="checkbox" v-model="game.done">
           
            Dohráno
          </label></div>
          <div class="gameSeries">
            Herní série: {{ game.series }}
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
    data() {
      return {
        showGrid: false
    }
  },
    setup (){
      const store = useGameStore();

  onMounted(() => {
     store.loadGames("xbox360");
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