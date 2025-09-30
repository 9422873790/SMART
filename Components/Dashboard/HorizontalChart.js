import React from 'react';
import ReactApexChart from 'react-apexcharts';

const options = {
  chart: {
    type: 'bar',
    height: 350,
    width:"100%",
    animations: {
      enabled: true,
      dynamicAnimation: {
        speed: 1000,
      },
    },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: '80%',
      borderRadiusApplication: 'end',
      borderRadius: 5,
      dataLabels: {
        position: 'top',
      },
    },
  },
  dataLabels: {
    enabled: false,
  },
  xaxis: {
    categories: ['Jan', '', 'Feb', '', 'Mar', '', 'Apr', '', 'May', '', 'Jun'],
    labels: {
      show: true,
    },
  },
};

const series = [
  {
    name: 'Seoul Rainfall',
    data: [21, null, 28, null, 41, null, 73, null, 99, null, 144],
  },
];

const HorizontalBarChart = () => {
  return (
    <div id="chart">
      <ReactApexChart options={options} series={series} type="bar" height={400} />
    </div>
  );
};

export default HorizontalBarChart;
