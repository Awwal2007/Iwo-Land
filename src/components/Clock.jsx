import { useEffect, useState } from "react";
import { FaRegCalendarAlt, FaRegClock } from "react-icons/fa";

function Clock() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const dateOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  const formattedDate = currentTime.toLocaleDateString("en-US", dateOptions);
  const formattedTime = currentTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="utility-clock">
      <span id="date" className="clock-date">
        <FaRegCalendarAlt aria-hidden="true" />
        <span>{formattedDate}</span>
      </span>
      <span id="time" className="clock-time">
        <FaRegClock aria-hidden="true" />
        <span>{formattedTime}</span>
      </span>
    </div>
  );
}

export default Clock;
