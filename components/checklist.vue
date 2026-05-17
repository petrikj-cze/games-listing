<template>
    <section class="category">
    <div class="section-title">
      <h2>Checklist</h2> <button  @click="showSection"> Zobrazit sekci </button>
    </div>

    <div class="game-grid" v-if="showGrid">

      <div class="game-card">
      <div class="hw-grid-view" >
        
      </div>
       
      </div>

    

    </div>
  </section>
</template>

<script>
  export default{
    data () {
      return {
        showGrid: true,
        
      }
    },
    computed: {
      showSection(){
        this.showGrid = !this.showGrid;
        if(this.showGrid)
      {
      
      }
      }
    }
  }
</script>

