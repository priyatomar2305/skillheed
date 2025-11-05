import React, { useEffect, useState } from "react";

const CountUp = ({ end, duration = 2000, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return; // Only start when "start" prop is true

    let startCount = 0;
    const increment = end / (duration / 16); // Smooth increment
    const timer = setInterval(() => {
      startCount += increment;
      if (startCount >= end) {
        startCount = end;
        clearInterval(timer);
      }
      setCount(Math.ceil(startCount));
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration, start]);

  return <span>{count.toLocaleString()}</span>;
};

export default CountUp;