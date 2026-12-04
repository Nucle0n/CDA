import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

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
        },

        decrease() {
            this.fontSize -= this.step;
        }
    }
}

createApp(myApp).mount('#app');