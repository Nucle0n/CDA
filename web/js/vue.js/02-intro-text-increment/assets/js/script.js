    

const myApp = {
    data() {
        return {
            fontSize: 16,
            msg: 'Change font size',
            step: 1,
        }
    },

    methods: {
        increase() {
            this.fontSize += this.step;
            this.$refs.element.textContent="(Taille du texte : " + this.fontSize + "px. Direction : ++)";
        },

        decrease() {
            this.fontSize -= this.step;
            this.$refs.element.textContent="(Taille du texte : " + this.fontSize + "px. Direction --)";
        }
    }
}

createApp(myApp).mount('#app');