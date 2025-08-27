import React, { useState } from "react";

function ProgressBar() {
  // progress: state variable to hold the current progress value (0-100)
  // setProgress: function to update the progress state
  const [progress, setProgress] = useState(0);

  /**
 * increment function increases the progress state by 10,
 * but ensures the value does not exceed 100.
 *
 * Explanation:
 * - setProgress is a setter function from useState hook to update the progress value.
 * - When using the functional form of setProgress, the current state value is passed as an argument.
 * - Here, 'prev' represents the previous/current value of the progress state at the moment setProgress is called.
 * - We add 10 to prev, then use Math.min to clamp the resulting value at a maximum of 100,
 *   so progress never goes beyond 100.
 */
const increment = () => setProgress(prev => Math.min(prev + 10, 100));

/**
 * decrement function decreases the progress state by 10,
 * but ensures the value does not go below 0.
 *
 * Explanation:
 * - Similar to increment, setProgress is called with a function that receives the previous state value ‘prev’.
 * - 'prev' is the current progress value before the update.
 * - We subtract 10 from prev, then use Math.max to clamp the value at a minimum of 0,
 *   so progress never becomes negative.
 */
const decrement = () => setProgress(prev => Math.max(prev - 10, 0));

  let barColor;
  if (progress < 40) barColor = 'red';
  else if (progress < 80) barColor = 'orange';
  else barColor = 'green';

  // Style to center the main container div vertically and horizontally using flexbox
  const mainContainer = {
    display: 'flex',
    flexDirection: 'column', // stack children vertically
    alignItems: 'center',    // center horizontally
  };

  // Style object for the progress bar container (outer box)
  const containerStyle = {
    width: '300px',          // fixed width for the bar
    height: '30px',          // fixed height for the bar
    border: '1px solid #ccc',// light gray border around the container
    marginBottom: '10px'     // spacing below the bar
  };

  // Style object for the actual progress bar (colored inner div)
  const progressBarStyle = {
    width: progress + '%',   // width depends on state progress (0-100%)
    height: '100%',          // fill entire container height
    backgroundColor: barColor,  // dynamic color based on progress
    transition: 'width 0.4s ease-in'  // smooth width transition when progress changes
  };

  // Style for the range slider input to visually match the progress bar width and color
  const rangeStyle = {
    width: '300px',          // match the progress bar width
    marginBottom: '10px',    // spacing below the slider
    // background is a gradient showing the progress color upto `progress` percentage,
    // and gray (#ccc) after that. This gives a visual fill effect to the slider track.
    background: `linear-gradient(to right, ${barColor} 0%, ${barColor} ${progress}%, #ccc ${progress}%, #ccc 100%)`,
    // Remove default browser stylings for consistent customizeability
    WebkitAppearance: 'none',
    appearance: 'none',
    height: '8px',           // slider track height
    borderRadius: '4px',     // rounded edges for the slider track
    outline: 'none'          // no outline when focused
  };

  return (
    <div style={mainContainer}>
      {/* Progress bar container */}
      <div style={containerStyle}>
        {/* Colored progress bar that fills according to progress and changes color */}
        <div id="testBgColor" style={progressBarStyle}></div>
      </div>

      {/* Range input slider to allow manual adjustment of progress */}
      <input
        type="range"
        min="0"
        max="100"
        value={progress}
        // Update progress state when slider value changes (convert string to number)
        onChange={e => setProgress(Number(e.target.value))}
        style={rangeStyle}
      />

      {/* Display the numeric value of the current progress */}
      <h2>{progress}%</h2>

      {/* Buttons to decrease or increase progress by 10% */}
      <button onClick={decrement}>-10%</button>
      <button onClick={increment}>+10%</button>
    </div>
  );
}

export default ProgressBar;
