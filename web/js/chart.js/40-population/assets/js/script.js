// console.log(Chart);
// console.log(Chart.version);

const popCanvas = document.getElementById("populationChart");
// console.log(popCanvas);

const context = popCanvas.getContext("2d");
// console.log(context);

// //test: 
// //{
//     context.fillStyle = "royalblue";

//     let barHeight = 50;

//     context.fillRect(
//         30,
//         popCanvas.height - barHeight,
//         50,
//         50
//     );

//     barHeight = 100;
//     context.fillStyle = "seagreen";
//     context.fillRect(
//         120,
//         popCanvas.height - barHeight,
//         50,
//         100
//     );

//     barHeight = 75
//     context.fillStyle = "tomato";
//     context.fillRect(
//         210,
//         popCanvas.height - barHeight,
//         50,
//         75
//     );
// //}

const configuration = {
    type: "bar",

    data: {
        labels: ["1950", "1960", "1970"],

        datasets: [
            {
                label: "Population",
                data: [40, 45, 50]
            }
        ]
    }
};

const populationChart = new Chart(context, configuration);
// console.log(populationChart);
// console.log(populationChart.data);
