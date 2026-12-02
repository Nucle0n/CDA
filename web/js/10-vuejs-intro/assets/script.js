import { createApp } from './vue.esm.browser.js';

const myApp = {
    // La partie data contient les variables
    data() {
        return {
            nom: "Mike",
            age: 20,
            ageRetraite: 64,
            intervalle: 1,
        }
    },

    // Lorsque l'app est prête (lien entre JS et HTML fait) on dit quelle est montée
    mounted() {
        // Chargement des données

    },

    computed: {
        ageCalcul(){
            return this.ageRetraite - this.age;
        },        
    },

    // Nos fonctions :
    methods: {
        vieillir() {
            this.age++;
        },

        rajeunir(event) {
            let toto = event.target.dataset.toto;
            console.log(toto);
            this.age -= toto;
        }
    }
}

createApp(myApp).mount('#monApp');

/* rajeunir.addEventListener('click', function(event) {

 }) */