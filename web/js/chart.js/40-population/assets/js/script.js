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
const years = ["1950", "1960", "1970", "1980", "1990", "2000"];
const population = [
    45684000,
    45684000,
    50772000,
    53880000,
    56709000,
    59049000
];

const shadowPlugin = {
    id: "datasetShadow",

    beforeDatasetDraw(chart) {
        const ctx = chart.ctx;

        ctx.save();

        ctx.shadowColor = "rgba(21, 29, 27, 0.51)";
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 3;
        ctx.shadowOffsetY = 4;
    },

    afterDatasetDraw(chart) {
        chart.ctx.restore();
    }
};

const configuration = {
    // type: "bar",
    // type: "line",

    data: {
        labels: years,

        datasets: [
            {
                type: "bar",
                label: "Population",
                data: population,

                backgroundColor: "#88ebd6",
                borderRadius: 6,
                borderSkipped: false,
                maxBarThickness: 80,
                order: 2
            },
            {
                type: "line",
                label: "Évolution",
                data: population,

                borderColor: "#ff0000",
                borderWidth: 2,

                pointRadius: 4,
                pointHoverRadius: 6,
                pointBackgroundColor: "#ffffff",
                pointBorderColor: "#ff0000",
                pointBorderWidth: 2,

                tension: 0.4,
                order: 1
            }
        ]
    },

    options: {
        responsive: true,
        aspectRatio: 2,

        layout: {
            padding: 10
        },

        plugins: {
            legend: {
                display: true,
                align: "center",

                labels: {
                    // color: "#64776f",
                    usePointStyle: true,
                    padding: 20,

                    filter: function(item) {
                        return item.datasetIndex === 0;
                    }
                }
            },

            tooltip: {
                // backgroundColor: "#244c42",
                padding: 12,
                cornerRadius: 8,
                displayColors: false
            }
        },

        scales: {
            x: {
                grid: {
                    display: false
                },
                border: {
                    display: false
                },
                ticks: {
                    // color: "#64776f"
                }
            },

            y: {
                beginAtZero: true,

                grid: {
                    // color: "#e7ede9"
                },
                border: {
                    display: false
                },
                ticks: {
                    // color: "#64776f",

                    callback: function(value) {
                        return value === 0
                            ? "0"
                            : value / 1000000 + " M";
                    }
                }
            }
        }
    },
    plugins: [shadowPlugin]
};

const populationChart = new Chart(context, configuration);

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

// configuration.data.datasets[0].data[2] = 20;
// console.log("1970 = " + configuration.data.datasets[0].data[2]);
// console.table(configuration.data.datasets[0].data);
// populationChart.update();

