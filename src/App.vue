

<template>
 
  <Dashboard />  
  
  <SectionHardware />
  <SectionPS1 />
  <SectionPS2 />
  <SectionPS4 />
  <SectionPSP />
  <SectionNintendoSwitch />
  <SectionNintendoDS />
  <SectionXbox360 />
</template>

<script>
  import Dashboard from '../components/dashboard.vue';
  import SectionHardware from '../components/section_hw.vue';
  import SectionPS1 from '../components/section_ps1.vue';
  import SectionPS2 from '../components/section_ps2.vue';
  import SectionPS4 from '../components/section_ps4.vue';
  import SectionPSP from '../components/section_psp.vue';
  import SectionXbox360 from '../components/section_xbox360.vue';
  import SectionNintendoSwitch from '../components/section_nintendoswitch.vue';
  import SectionNintendoDS from '../components/section_nintendods.vue';
  import Checklist from '../components/checklist.vue';
  


  export default {
  components: {
    Dashboard,
    SectionPS1,
    SectionPS2,
    SectionPS4,
    SectionPSP,
    SectionXbox360,
    SectionNintendoSwitch,
    SectionNintendoDS,
    SectionHardware,
    Checklist
  },

  props: {},

  data() {
    return {
     

    }
  }
}
</script>

<style>
:root {
  --bg: #f4f8f4;

  --surface: rgba(255, 255, 255, 0.72);

  --primary: #2f6f57;

  --primary-light: #4f9475;

  --text: #1d2b24;

  --text-soft: #64756c;

  --border: rgba(47, 111, 87, 0.12);

  --shadow:
    0 10px 30px rgba(20, 40, 30, 0.06);

  --radius: 22px;

  --blur: blur(18px);
}

/* RESET */

* {
  margin: 0;
  padding: 0;

  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background:
    radial-gradient(
      circle at top left,
      rgba(80, 160, 120, 0.12),
      transparent 35%
    ),
    var(--bg);

  color: var(--text);

  font-family:
    Inter,
    system-ui,
    sans-serif;

  padding: 28px;
}

/* HEADER */

.topbar {
  margin-bottom: 42px;
}

.topbar h1 {
  font-size: clamp(2.3rem, 5vw, 4.2rem);

  font-weight: 800;

  letter-spacing: -0.04em;

  color: var(--primary);

  margin-bottom: 10px;
}

.topbar p {
  color: var(--text-soft);

  line-height: 1.7;

  max-width: 760px;
}

/* DASHBOARD */

.dashboard {
  display: grid;

  grid-template-columns:
    repeat(auto-fit, minmax(200px, 1fr));

  gap: 18px;

  margin-bottom: 55px;
}

.stat-card {
  background: var(--surface);

  backdrop-filter: var(--blur);

  border-radius: var(--radius);

  border: 1px solid var(--border);

  padding: 22px;

  min-height: 120px;

  display: flex;
  flex-direction: column;
  justify-content: space-between;

  box-shadow: var(--shadow);

  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.stat-card:hover {
  transform: translateY(-4px);

  box-shadow:
    0 18px 38px rgba(20, 40, 30, 0.1);
}

.stat-title {
  font-size: 12px;

  text-transform: uppercase;

  letter-spacing: 0.08em;

  color: var(--text-soft);
}

.stat-value {
  font-size: 1.8rem;

  font-weight: 700;

  color: var(--primary);
}

.stat-value-platform {
  font-size: 11px;

  text-align: right;

  color: var(--primary-light);
}

.total {
  background:
    linear-gradient(
      135deg,
      rgba(79, 148, 117, 0.16),
      rgba(255, 255, 255, 0.7)
    );
}

/* CATEGORY */

.category {
  margin-bottom: 55px;
}

.section-title {
  display: flex;

  justify-content: space-between;

  align-items: center;

  margin-bottom: 22px;

  padding: 18px 22px;

  background: var(--surface);

  backdrop-filter: var(--blur);

  border-radius: var(--radius);

  border: 1px solid var(--border);

  box-shadow: var(--shadow);
}

.section-title h2 {
  font-size: 1.5rem;

  color: var(--primary);

  font-weight: 700;
}

/* BUTTON */

button {
  border: none;

  background: var(--primary);

  color: white;

  padding: 10px 16px;

  border-radius: 12px;

  font-size: 13px;

  cursor: pointer;

  transition:
    transform 0.2s ease,
    background 0.2s ease;
}

button:hover {
  background: var(--primary-light);

  transform: translateY(-2px);
}

/* GRID */

.game-grid {
  display: grid;

  grid-template-columns:
    repeat(auto-fill, minmax(220px, 1fr));

  gap: 18px;
}

/* CARD */

.game-card {
  background: var(--surface);

  backdrop-filter: var(--blur);

  border-radius: 24px;

  overflow: hidden;

  border: 1px solid var(--border);

  box-shadow: var(--shadow);

  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;

  display: flex;
  flex-direction: column;
}

.game-card:hover {
  transform: translateY(-5px);

  box-shadow:
    0 20px 40px rgba(20, 40, 30, 0.1);
}

/* IMAGE */

.game-card img {
  width: 100%;

  height: 220px;

  object-fit: cover;

  display: block;
}

/* CONTENT */

.game-content {
  padding: 16px;

  display: flex;
  flex-direction: column;

  gap: 10px;
}

/* TITLE */

.game-content h3 {
  font-size: 15px;

  line-height: 1.5;

  color: var(--primary);

  font-weight: 700;
}

/* PRICE */

.price {
  background:
    rgba(79, 148, 117, 0.08);

  color: var(--primary);

  border-radius: 12px;

  padding: 10px;

  text-align: center;

  font-size: 13px;

  font-weight: 700;
}

.hwinfo{
  font-size: 12px;
  border:1px solid #2f6f57;
  border-radius: 3px;
  padding:5px;
  background-color: white;

}

/* PLATFORM */

.platform {
  background:
    rgba(79, 148, 117, 0.06);

  border-radius: 12px;

  padding: 8px;

  text-align: center;

  font-size: 11px;

  color: var(--text-soft);
}

/* NOTE */

.note {
  color: var(--text-soft);

  line-height: 1.6;

  font-size: 12px;

  flex: 1;
}

/* EXTRA */

.comdiv,
.foto,
.gameSeries {
  background:
    rgba(79, 148, 117, 0.06);

  border-radius: 12px;

  padding: 9px;

  font-size: 11px;

  color: var(--text-soft);

  text-align: center;
}

/* FOTO */

.foto img {
  max-width: 22px;
  max-height: 22px;

  margin-top: 6px;
}

/* CHECKBOX */

.completed {
  display: flex;

  align-items: center;
  justify-content: center;

  gap: 8px;

  font-size: 12px;
}

.completed input[type="checkbox"] {
  width: 15px;
  height: 15px;

  accent-color: var(--primary);

  cursor: pointer;
}

/* ACCESSORIES */

.accesories,
.hw-detail {
  background: var(--surface);
  backdrop-filter: var(--blur);
  border-radius: var(--radius);
  border: 1px solid var(--border);
  padding: 22px;
  box-shadow: var(--shadow);
font-size:12px;
  
}

.accesories h3 {
  color: var(--primary);

  margin-bottom: 16px;

  font-size: 18px;
}


.hw-detail {
  padding: 26px;
}

.hw-detail p {
  margin-top: 18px;

  line-height: 1.8;

  color: var(--text-soft);

  font-size: 14px;
}

.close-details {
  margin-top: 28px;
}

/* RESPONSIVE */

@media (max-width: 900px) {

  body {
    padding: 18px;
  }

  .section-title {
    flex-direction: column;

    align-items: flex-start;

    gap: 14px;
  }

  .game-grid {
    grid-template-columns:
      repeat(auto-fill, minmax(180px, 1fr));
  }
}

@media (max-width: 600px) {

  .game-grid {
    grid-template-columns: 1fr;
  }

  .topbar h1 {
    font-size: 2.4rem;
  }

  .section-title h2 {
    font-size: 1.3rem;
  }

  .stat-value {
    font-size: 1.5rem;
  }
}

</style>