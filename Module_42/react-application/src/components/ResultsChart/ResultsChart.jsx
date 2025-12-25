import React from "react";
import { Line, LineChart, XAxis, YAxis } from "recharts";

const resultData = [
  { id: 1, name: "Alice", physics: 85, chemistry: 78, math: 92 },
  { id: 2, name: "Bob", physics: 74, chemistry: 81, math: 69 },
  { id: 3, name: "Charlie", physics: 90, chemistry: 88, math: 95 },
  { id: 4, name: "David", physics: 62, chemistry: 70, math: 65 },
  { id: 5, name: "Emma", physics: 88, chemistry: 84, math: 91 },
  { id: 6, name: "Frank", physics: 79, chemistry: 72, math: 85 },
  { id: 7, name: "Grace", physics: 93, chemistry: 89, math: 97 },
  { id: 8, name: "Hannah", physics: 68, chemistry: 74, math: 70 },
  { id: 9, name: "Ian", physics: 81, chemistry: 77, math: 84 },
  { id: 10, name: "Julia", physics: 76, chemistry: 80, math: 78 },
  { id: 11, name: "Kevin", physics: 84, chemistry: 85, math: 90 },
  { id: 12, name: "Liam", physics: 65, chemistry: 69, math: 60 },
  { id: 13, name: "Mia", physics: 91, chemistry: 93, math: 96 },
  { id: 14, name: "Noah", physics: 87, chemistry: 82, math: 88 },
  { id: 15, name: "Olivia", physics: 92, chemistry: 90, math: 94 },
  { id: 16, name: "Paul", physics: 70, chemistry: 75, math: 73 },
  { id: 17, name: "Quinn", physics: 77, chemistry: 79, math: 81 },
  { id: 18, name: "Ryan", physics: 83, chemistry: 76, math: 80 },
  { id: 19, name: "Sophia", physics: 89, chemistry: 91, math: 93 },
  { id: 20, name: "Tom", physics: 66, chemistry: 71, math: 68 }
];

const ResultsChart = () => {
  return (
    <div>
      <LineChart width={800} height={500} data={resultData}>
        <XAxis dataKey="name"></XAxis>
        <YAxis></YAxis>
        <Line dataKey="math"></Line>
        <Line dataKey={"chemistry"} stroke="red"></Line>
      </LineChart>
    </div>
  );
};

export default ResultsChart;
