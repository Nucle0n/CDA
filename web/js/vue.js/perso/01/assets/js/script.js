const app = {
    data() {
        return {
            firstName: "Thibaud",
            lastName: "Guinchard",
            age: 44,
            training: "CDA",
        };
    }
};

Vue.createApp(app).mount("#app");