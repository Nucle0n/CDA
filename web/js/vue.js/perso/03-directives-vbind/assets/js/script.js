import { createApp } from './vue.esm-browser.js';

const app = {
    data() {
        return {
            message: "Bonjour Vue.js !",
            fontSize: 32,
            step: 2,
            textColor: "black",
            backgroundColor: "white",
            isBold: false,
            textAlign: "right"
        };

    },

    methods: {
        // txtAlignRight(){
        //     this.textAlign = right;
        // },
        increaseFontSize() {
            this.fontSize += this.step;
        },
        decreaseFontSize() {
            this.fontSize -= this.step;
        },
        setRed() {
            this.textColor = "red";
        },
        setBlue() {
            this.textColor = "blue";
        },
        setGreen() {
            this.textColor = "green";
        },
        toggleBold() {
            this.isBold = !this.isBold;
        },
        toggleBackground() {
            this.backgroundColor = this.backgroundColor === "white" ? "lightgray" : "white"; 

            // Equivalent :
            // if (this.backgroundColor === "white"){
            //     this.backgroundColor = "lightgray"
            // } else {
            //     this.backgroundColor = "white"
            // }
        },
        reset() {
            this.fontSize = 32;
            this.textColor = "black";
            this.step = 2;
            this.isBold = false;
            this.backgroundColor = "white";
        }
    },

    computed: {
        textStyle() {
            return {
                fontSize: this.fontSize + "px",
                color: this.textColor,
                backgroundColor: this.backgroundColor,
                fontWeight: this.isBold ? "bold" : "normal", 
            }
        }
    }
}

createApp(app).mount("#app");