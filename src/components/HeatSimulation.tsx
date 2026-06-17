/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Flame, Snowflake, Settings } from "lucide-react";

export default function HeatSimulation() {
  const size = 15; // 15x15 grid is perfect for visual fidelity and lightweight iterations
  const [grid, setGrid] = useState<number[][]>(() =>
    Array(size).fill(0).map(() => Array(size).fill(25)) // Initial grid at room temp 25°C
  );
  
  // Boundary temps
  const [topTemp, setTopTemp] = useState(100);
  const [bottomTemp, setBottomTemp] = useState(0);
  const [leftTemp, setLeftTemp] = useState(50);
  const [rightTemp, setRightTemp] = useState(0);

  const [isRunning, setIsRunning] = useState(false);
  const [iterations, setIterations] = useState(0);
  const [convergenceValue, setConvergenceValue] = useState<number>(0);
  const [toolMode, setToolMode] = useState<"heat" | "cool">("heat");
  const [selectedPreset, setSelectedPreset] = useState("industrial");

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Set preset environments
  const applyPreset = (preset: string) => {
    setSelectedPreset(preset);
    setIsRunning(false);
    setIterations(0);
    setConvergenceValue(0);

    const newGrid = Array(size).fill(0).map(() => Array(size).fill(25));
    
    if (preset === "industrial") {
      setTopTemp(100);
      setBottomTemp(0);
      setLeftTemp(60);
      setRightTemp(0);
      // Initialize boundaries
      for (let j = 0; j < size; j++) newGrid[0][j] = 100;
      for (let j = 0; j < size; j++) newGrid[size-1][j] = 0;
      for (let i = 0; i < size; i++) newGrid[i][0] = 60;
      for (let i = 0; i < size; i++) newGrid[i][size-1] = 0;
    } else if (preset === "steady") {
      setTopTemp(50);
      setBottomTemp(50);
      setLeftTemp(50);
      setRightTemp(50);
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          newGrid[i][j] = 50;
        }
      }
    } else { // Spot source / Cold plate
      setTopTemp(20);
      setBottomTemp(20);
      setLeftTemp(20);
      setRightTemp(20);
      // Place a heavy thermal seed in the center
      const center = Math.floor(size / 2);
      newGrid[center][center] = 100;
      newGrid[center-1][center] = 90;
      newGrid[center+1][center] = 90;
      newGrid[center][center-1] = 90;
      newGrid[center][center+1] = 90;
    }
    setGrid(newGrid);
  };

  // Run a single Jacobi iteration step to solve LaSalle's finite difference equation
  const stepNumericalSolver = () => {
    setGrid((currentGrid) => {
      const nextGrid = currentGrid.map((row) => [...row]);
      let maxDiff = 0;

      // Apply discrete Laplace's formula for internal grid cells
      for (let i = 1; i < size - 1; i++) {
        for (let j = 1; j < size - 1; j++) {
          // If the cell was manual source, preserve its source heat to simulate a continuous heater/cooler
          const isCoreSource = (currentGrid[i][j] === 100 || currentGrid[i][j] === 0) &&
                               (i === Math.floor(size/2) && j === Math.floor(size/2) && selectedPreset === "spot");

          if (!isCoreSource) {
            const nextVal = (
              currentGrid[i - 1][j] +
              currentGrid[i + 1][j] +
              currentGrid[i][j - 1] +
              currentGrid[i][j + 1]
            ) / 4;

            const diff = Math.abs(nextVal - currentGrid[i][j]);
            if (diff > maxDiff) {
              maxDiff = diff;
            }
            nextGrid[i][j] = parseFloat(nextVal.toFixed(2));
          }
        }
      }

      // Enforce outer Dirichlet boundary conditions
      for (let j = 0; j < size; j++) {
        nextGrid[0][j] = topTemp;
        nextGrid[size - 1][j] = bottomTemp;
      }
      for (let i = 0; i < size; i++) {
        nextGrid[i][0] = leftTemp;
        nextGrid[i][size - 1] = rightTemp;
      }

      setConvergenceValue(parseFloat(maxDiff.toFixed(5)));
      return nextGrid;
    });
    setIterations((prev) => prev + 1);
  };

  // Handle auto-runner interval
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        stepNumericalSolver();
      }, 80);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, topTemp, bottomTemp, leftTemp, rightTemp, selectedPreset]);

  // Clean initialization
  useEffect(() => {
    applyPreset("industrial");
  }, []);

  // Set individual cells on Click
  const handleCellClick = (row: number, col: number) => {
    const valueToSet = toolMode === "heat" ? 100 : 0;
    setGrid((prev) => {
      const copy = prev.map((r) => [...r]);
      copy[row][col] = valueToSet;
      return copy;
    });
    setConvergenceValue(1.0); // Reset convergence flag to show activity
  };

  // Color generator (Formal Minimalist Scale: Cool Navy/Slate -> Soft Copper/Gold)
  const getCellColor = (temp: number) => {
    // Normalization between 0 and 100
    const ratio = Math.max(0, Math.min(100, temp)) / 100;
    
    // Formal color palette:
    // Cold (0°C): Deep Navy Blue/slate-900 (RGB: 15, 23, 42)
    // Warm (50°C): Neutral Blue/Slate-400 (RGB: 148, 163, 184)
    // Hot (100°C): Soft Warm Copper (RGB: 194, 120, 3) / orangeish-brown-gold
    
    let r, g, b;
    if (ratio < 0.5) {
      // Interpolate between (15, 23, 42) and (148, 163, 184)
      const factor = ratio * 2;
      r = Math.round(15 + (148 - 15) * factor);
      g = Math.round(23 + (163 - 23) * factor);
      b = Math.round(42 + (184 - 42) * factor);
    } else {
      // Interpolate between (148, 163, 184) and (194, 120, 3)
      const factor = (ratio - 0.5) * 2;
      r = Math.round(148 + (194 - 148) * factor);
      g = Math.round(163 + (120 - 163) * factor);
      b = Math.round(184 + (3 - 184) * factor);
    }
    
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div id="heat-engine-container" className="border border-white/10 bg-[#0a0a0a] p-5 rounded-2xl flex flex-col gap-6 text-slate-200 shadow-xl max-w-xl mx-auto backdrop-blur-md">
      <div className="flex flex-col gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center justify-between">
          <h4 className="font-sans font-semibold text-base text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-505 animate-pulse"></span>
            Virtual 2D Steady-State Solver
          </h4>
          <span className="text-xs font-mono font-medium text-slate-400 bg-white/5 px-2.5 py-0.5 rounded border border-white/10">
            FDM / Jacobi Iterative
          </span>
        </div>
        <p className="text-xs text-slate-405 leading-relaxed">
          Interactive simulation modeling 2D thermal conduction. Inject heat seeds directly on the 15×15 mesh, adjust discrete boundary temps, and watch heat diffuse according to Laplace’s PDE.
        </p>
      </div>

      {/* Preset Pickers */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-mono text-slate-400">Boundary Presets:</span>
        <button
          id="btn-preset-industrial"
          onClick={() => applyPreset("industrial")}
          className={`px-3 py-1.5 rounded-full font-mono border transition-all cursor-pointer ${
            selectedPreset === "industrial"
              ? "bg-[#1f1f1f] border-indigo-550 text-white font-medium shadow-sm"
              : "border-white/10 bg-white/5 text-slate-350 hover:border-white/35 hover:text-white"
          }`}
        >
          Industrial Plate
        </button>
        <button
          id="btn-preset-spot"
          onClick={() => applyPreset("spot")}
          className={`px-3 py-1.5 rounded-full font-mono border transition-all cursor-pointer ${
            selectedPreset === "spot"
              ? "bg-[#1f1f1f] border-indigo-550 text-white font-medium shadow-sm"
              : "border-white/10 bg-white/5 text-slate-350 hover:border-white/35 hover:text-white"
          }`}
        >
          Central Core Heat Seeds
        </button>
        <button
          id="btn-preset-steady"
          onClick={() => applyPreset("steady")}
          className={`px-3 py-1.5 rounded-full font-mono border transition-all cursor-pointer ${
            selectedPreset === "steady"
              ? "bg-[#1f1f1f] border-indigo-550 text-white font-medium shadow-sm"
              : "border-white/10 bg-white/5 text-slate-350 hover:border-white/35 hover:text-white"
          }`}
        >
          Uniform Ambient 50°C
        </button>
      </div>

      {/* Boundary Controllers */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-white/5 p-3 rounded-2xl border border-white/10">
        <div>
          <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">Top Bound Temp</label>
          <div className="flex items-center gap-1.5">
            <input
              type="range"
              min="0"
              max="100"
              value={topTemp}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setTopTemp(val);
                setGrid((prev) => {
                  const copy = prev.map(r => [...r]);
                  for (let j = 0; j < size; j++) copy[0][j] = val;
                  return copy;
                });
              }}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <span className="text-xs font-mono font-medium text-slate-300 w-8 text-right">{topTemp}°</span>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">Bottom Bound Temp</label>
          <div className="flex items-center gap-1.5">
            <input
              type="range"
              min="0"
              max="100"
              value={bottomTemp}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setBottomTemp(val);
                setGrid((prev) => {
                  const copy = prev.map(r => [...r]);
                  for (let j = 0; j < size; j++) copy[size - 1][j] = val;
                  return copy;
                });
              }}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <span className="text-xs font-mono font-medium text-slate-300 w-8 text-right">{bottomTemp}°</span>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">Left Bound Temp</label>
          <div className="flex items-center gap-1.5">
            <input
              type="range"
              min="0"
              max="100"
              value={leftTemp}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setLeftTemp(val);
                setGrid((prev) => {
                  const copy = prev.map(r => [...r]);
                  for (let i = 0; i < size; i++) copy[i][0] = val;
                  return copy;
                });
              }}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <span className="text-xs font-mono font-medium text-slate-300 w-8 text-right">{leftTemp}°</span>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">Right Bound Temp</label>
          <div className="flex items-center gap-1.5">
            <input
              type="range"
              min="0"
              max="100"
              value={rightTemp}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setRightTemp(val);
                setGrid((prev) => {
                  const copy = prev.map(r => [...r]);
                  for (let i = 0; i < size; i++) copy[i][size - 1] = val;
                  return copy;
                });
              }}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <span className="text-xs font-mono font-medium text-slate-300 w-8 text-right">{rightTemp}°</span>
          </div>
        </div>
      </div>

      {/* Main Grid View */}
      <div className="flex flex-col items-center justify-center p-3 bg-black/40 border border-white/5 rounded-2xl relative overflow-hidden">
        {/* Heat source selector absolute tag */}
        <div className="absolute top-3 left-3 bg-neutral-900/90 backdrop-blur-md border border-white/10 text-white rounded-lg p-1 flex items-center gap-1 text-[10px]">
          <button
            id="tool-heat-select"
            onClick={() => setToolMode("heat")}
            className={`p-1 rounded cursor-pointer ${toolMode === "heat" ? "bg-amber-600 text-white font-semibold shadow-xs" : "text-slate-400 hover:text-white"}`}
            title="Heat Seed Pen (+100°C)"
          >
            <Flame className="w-3.5 h-3.5" />
          </button>
          <button
            id="tool-cool-select"
            onClick={() => setToolMode("cool")}
            className={`p-1 rounded cursor-pointer ${toolMode === "cool" ? "bg-indigo-650 text-white font-semibold shadow-xs" : "text-slate-400 hover:text-white"}`}
            title="Cold Seed Pen (0°C)"
          >
            <Snowflake className="w-3.5 h-3.5" />
          </button>
          <span className="px-1.5 text-slate-400 font-mono">Interactive Pen</span>
        </div>

        {/* The 15x15 physical canvas matrix representation */}
        <div 
          className="grid gap-[1.5px] items-center justify-center pointer-events-auto select-none mt-7 mb-1"
          style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
        >
          {grid.map((row, rIdx) =>
            row.map((val, cIdx) => {
              const color = getCellColor(val);
              const isBoundary = rIdx === 0 || rIdx === size - 1 || cIdx === 0 || cIdx === size - 1;
              return (
                <div
                  key={`${rIdx}-${cIdx}`}
                  onClick={() => !isBoundary && handleCellClick(rIdx, cIdx)}
                  style={{ backgroundColor: color }}
                  className={`w-4 h-4 md:w-5 md:h-5 transition-all duration-150 relative group cursor-crosshair rounded-[2px]`}
                  title={`[Node ${rIdx},${cIdx}] Temp: ${val}°C`}
                >
                  {/* Subtle hover effect to show cell coords */}
                  <div className="hidden group-hover:block absolute bottom-full left-1/2 transform -translate-x-1/2 bg-black text-white font-mono text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap z-50 pointer-events-none border border-white/10 shadow-lg">
                    {val.toFixed(1)}°C
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="text-[10px] font-mono text-slate-500 mt-2 flex items-center justify-between w-full px-2">
          <span>Boundary Dirichlet Enforced</span>
          <span className="text-[9px] opacity-60">Click any core cell to inject heat source</span>
        </div>
      </div>

      {/* Numerical Stats & Simulation Speed Controls */}
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="border border-white/10 bg-white/5 p-2 rounded-xl">
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Iterative Step</div>
            <div className="text-sm font-mono font-semibold text-white">{iterations}</div>
          </div>
          <div className="border border-white/10 bg-white/5 p-2 rounded-xl">
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Grid Nodes</div>
            <div className="text-sm font-mono font-semibold text-white">225 (15×15)</div>
          </div>
          <div className="border border-white/10 bg-white/5 p-2 rounded-xl">
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Max Delta (T)</div>
            <div className="text-sm font-mono font-semibold text-white">
              {convergenceValue === 0 ? "0.00000" : convergenceValue.toFixed(5)}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="flex gap-2">
            <button
              id="btn-run-thermal-simulation"
              onClick={() => setIsRunning(!isRunning)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-medium border cursor-pointer transition-all ${
                isRunning
                  ? "bg-amber-600/10 text-amber-400 border-amber-500/30 hover:bg-amber-600/20"
                  : "bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              {isRunning ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-white fill-white" />}
              {isRunning ? "Simulating" : "Start Iterations"}
            </button>

            <button
              id="btn-single-step-simulation"
              onClick={stepNumericalSolver}
              disabled={isRunning}
              className="flex items-center gap-1 px-3 py-2 rounded-full text-xs font-mono font-medium border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:border-white/35 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              title="Compute standard single iteration"
            >
              <Settings className="w-3.5 h-3.5" />
              Single Step
            </button>

            <button
              id="btn-reset-simulation"
              onClick={() => applyPreset(selectedPreset)}
              className="flex items-center justify-center p-2.5 rounded-full text-xs font-mono font-medium border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:border-white/35 cursor-pointer"
              title="Reset Plate to preset state"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="text-right text-[10px] font-mono text-slate-550">
            {convergenceValue < 0.005 ? (
              <span className="text-emerald-400 font-medium">Converged / Steady State</span>
            ) : (
              <span className="text-amber-400 font-medium animate-pulse">Heat Diffusing...</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
