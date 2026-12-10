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
    // type: "bar",
    // type: "line",

    data: {
        labels: ["1950", "1960", "1970", "1980", "1990", "2000"],

        datasets: [
            {
                type: "bar",
                label: "France",
                data: [42, 46, 51, 54, 57, 59]
            },
            {
                type: "line",
                label: "Italie",
                data: [47, 50, 54, 56, 57, 57]
            }
        ]
    }
};

const populationChart = new Chart(context, configuration);
console.log(configuration.data.datasets[0].data[2]);
// console.log(populationChart);
// console.log(populationChart.data);


// // equivalent :
// const populationChart = new Chart(context, {
//     type: "bar",

//     data: {
//         labels: ["1950", "1960", "1970"],

//         datasets: [
//             {
//                 label: "Population",
//                 data: [40, 45, 50]
//             }
//         ]
//     }
// });

configuration.data.datasets[0].data[2] = 20;

