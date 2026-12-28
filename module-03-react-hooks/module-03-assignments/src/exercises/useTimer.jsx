import { useEffect, useState } from "react";

const formatTime = () => new Date().toLocaleTimeString();

const useTimer = () => {
  const [time, setTime] = useState(formatTime);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(formatTime());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return time;
};

export default useTimer;
