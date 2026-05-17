import { defineStore } from 'pinia';

export const useGameStore = defineStore('games', {
    state: () => ({
        gamesps1: [],
        gamespsp: [],
        gamesps2: [],
        gamesps4: [],
        gamesNintendoSwitch: [],
        gamesNintendoDS: [],
        gamesXbox360: [],
        hw: [],
        counts: {},
        games: {},
        totalValue: 0,
        hwTotalValue: 0,
        values: {}
    }),

    actions: {
        async loadGames(platform) {
            console.log(platform)
            const response = await fetch(
                'http://localhost:3000/games?platform='+platform
            );

            const data = await response.json();

            this.games[platform] = data;
        },
        async countGames(platform) {
            
            const response = await fetch(
                'http://localhost:3000/counter?platform='+platform
            );

            const data = await response.json();

            this.counts[platform] = Number(data[0].count );
        },
        async loadHardware() {
            const response = await fetch(
                'http://localhost:3000/hardware'
            );

            const data = await response.json();

            this.hw = data;
        },
        async hwTotalValue() {
            const response = await fetch(
                'http://localhost:3000/hwsumtotal'
            );

            const data = await response.json();

            this.hwTotalValue = Number(data[0].total );
        },
        async totalValue() {
            const response = await fetch(
                'http://localhost:3000/sumtotal'
            );

            const data = await response.json();

            this.totalValue = Number(data[0].total );
        },
        async valuesByPlatform(platform) {
            const response = await fetch(
                'http://localhost:3000/sum?platform='+platform
            );

            const data = await response.json();

            this.values[platform] = Number(data[0].total );
        }
    }
});