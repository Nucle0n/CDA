import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

const app = {
    data() {
        return {
            firstName: "Thibaud",
            lastName: "Guinchard",
            age: 44,
            training: "CDA",
            step: 1,
        };
    },

    methods: {
        // sayHello() {
        //     console.log("Exécution de sayHello()");
        //     return "Bonjour " + this.firstName + " !";
        // },
        increaseAge() {
            this.age += this.step;
            console.log("Age ++");
            // console.log(this);
            // console.log(app);
            // console.log(this === app);
        },
        decreaseAge() {
            this.age -= this.step;
            console.log("Age --");
        },
        increaseStep() {
            this.step++;
            console.log("Step ++")
        },
        decreaseStep() {
            this.step--;
            console.log("Step --")
        },
        reset() {
            this.age = 44;
            this.step = 1;
            this.training = "CDA";
            console.log("RESET !")
        },
        changeTraining() {
            this.training = "ISI";
        }
    },
    
    computed: {
        computedMsg() {
            console.log("Exécution de computedMsg()");
            return "- " + this.training + " - TESTING -";
        },
        sayHello() {
            console.log("Exécution de sayHello()");
            return "Bonjour " + this.firstName + " !";
        },
        fullName() {
            return this.firstName + " " + this.lastName;
        },
        nextYearAge() {
            return this.age + 1;
        }
    }

};

createApp(app).mount("#app");