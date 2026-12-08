import { useEffect, useState } from 'react';

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const readTime = () => formatter.format(new Date());

export default function LocalTime({ className }) {
  const [time, setTime] = useState(readTime);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(readTime()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className={className} title="India Standard Time (UTC+05:30)">
      {time} IST
    </span>
  );
}
