import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

const app = {
    data() {
        return {
            firstName: "Thibaud",
            lastName: "Guinchard",
            age: 44,
            training: "CDA",
            step: 1,
            sayHello() {
                console.log("Bonjour " + this.firstName + " !");
            }
        };
    },

    methods: {
        increaseAge() {
            this.age += this.step;
        },
        decreaseAge() {
            this.age -= this.step;
        },
        increaseStep() {
            this.step++;
        },
        decreaseStep() {
            this.step--;
        },
        reset() {

        }
    }
};
createApp(app).mount("#app");