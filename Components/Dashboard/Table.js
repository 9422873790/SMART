"use client";
import React, { useEffect, useRef } from "react";
import {
  Chart,
  initTE,
} from "tw-elements";

const ChartValuesFormattingExample = () => {
  const canvasRef = useRef(null);

  // Data
  const dataChartValuesFormattingExample = {
    type: 'bar',
    data: {
      labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday '],
      datasets: [
        {
          label: 'Sales',
          data: [2112, 2343, 2545, 3423, 2365, 1985, 987],
        },
      ],
    },
  };

  // Options
  const optionsChartValuesFormattingExample = {
    options: {
      scales: {
        y: {
          ticks: {
            callback: function (value, index, values) {
              return '$' + value;
            },
          },
        },
      },
    },
  };

  useEffect(() => {
    const canvasParent = canvasRef.current.parentNode;

    if (canvasRef.current) {
      // Remove the previous canvas from the DOM
      const canvasParent = canvasRef.current.parentNode;
      canvasParent.removeChild(canvasRef.current);
    }

    // Create a new canvas element
    const newCanvas = document.createElement("canvas");
    newCanvas.id = "chart-values-formatting-example";
    canvasRef.current = newCanvas;
    canvasParent.appendChild(newCanvas);

    // Create a new chart
    new Chart(
      canvasRef.current,
      dataChartValuesFormattingExample,
      optionsChartValuesFormattingExample
    );
  }, []);

  return (
    <div>
      <div className="h-full" ref={canvasRef}></div>
    </div>
  );
}

export default ChartValuesFormattingExample;
