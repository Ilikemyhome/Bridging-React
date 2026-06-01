import { useState, useRef, useEffect } from "react";
import { Chart, BarController, BarElement, CategoryScale, LinearScale } from "chart.js";

Chart.register(BarController, BarElement, CategoryScale, LinearScale);

export default function PollDashboard() {
  const [votes, setVotes] = useState({
    React: 0,
    Vue: 0,
    Svelte: 0,
    Angular: 0,
  });

  const canvasRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    // If no chart exists yet, create it imperatively
    if (!chartInstanceRef.current) {
      const ctx = canvasRef.current.getContext("2d");

      chartInstanceRef.current = new Chart(ctx, {
        type: "bar",
        data: {
          labels: Object.keys(votes),
          datasets: [
            {
              label: "Votes",
              data: Object.values(votes),
              backgroundColor: ["#61dafb", "#42b883", "#ff3e00", "#dd0031"],
            },
          ],
        },
        options: {
          responsive: true,
          animation: false,
        },
      });
    } else {
      // Chart already exists then sync new state into the existing instance
      chartInstanceRef.current.data.datasets[0].data = Object.values(votes);
      chartInstanceRef.current.update();
    }

  
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [votes]);

  const handleVote = (framework) => {
    setVotes((prev) => ({
      ...prev,
      [framework]: prev[framework] + 1,
    }));
  };
  const handleReset = () => {
    setVotes({
      React: 0,
      Vue: 0,
      Svelte: 0,
      Angular: 0,
    });
  };

  return (
    <div style={{ width: "500px", margin: "0 auto" }}>
      <h2>Favorite JavaScript Framework</h2>

      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        {Object.keys(votes).map((fw) => (
          <button key={fw} onClick={() => handleVote(fw)}>
            Vote {fw}

          </button>
          
        ))}
        <button onClick={handleReset} style={{ marginLeft: "1rem" }}>
            Reset Votes
        </button>
      </div>

      <canvas ref={canvasRef} width={400} height={300} />
    </div>
  );


}
