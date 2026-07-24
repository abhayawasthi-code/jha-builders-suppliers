import { useEffect, useRef, useState } from "react";

function useCountUp(target, duration = 2000, start = false) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf;
    let startTime;

    const tick = (now) => {
      if (startTime === undefined) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);

  return value;
}

function CounterCard({ item, start }) {
  const value = useCountUp(item.number, 2000, start);

  return (
    <div
      className="group relative flex h-full flex-col items-center justify-center overflow-hidden rounded-lg text-center transition-all duration-500 hover:-translate-y-2"
      style={{
        fontFamily: "Roboto",
        padding: "34px 18px",
        backgroundColor: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        backdropFilter: "blur(6px)",
      }}
    >
      {/* Gold bar across the top on hover */}
      <span className="absolute left-0 top-0 h-[3px] w-0 bg-[#FFB703] transition-all duration-500 group-hover:w-full" />

      <div className="flex items-start justify-center">
        <span
          className="font-bold text-[#FFB703]"
          style={{ fontSize: "clamp(32px, 6vw, 46px)", lineHeight: 1 }}
        >
          {value}
        </span>
        <span
          className="font-bold text-[#FFB703]"
          style={{ fontSize: "clamp(32px, 6vw, 46px)", lineHeight: 1 }}
        >
          {item.suffix}
        </span>
      </div>

      {/* Small gold divider */}
      <span
        className="mt-4 block transition-all duration-500 group-hover:w-[52px]"
        style={{ width: "28px", height: "3px", backgroundColor: "#FFB703" }}
      />

      <span
        className="mt-4 block font-bold text-white"
        style={{ fontSize: "clamp(14px, 3.4vw, 17px)", lineHeight: 1.4 }}
      >
        {item.title}
      </span>
    </div>
  );
}

export default function CounterSection({ counters }) {
  const [start, setStart] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://www.jhapcompany.com/assets/images/bg/counter-bg2.jpg')",
      }}
    >
      {/* Navy overlay keeps the numbers readable on any photo */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #16224AE6 0%, #1B2A57F2 100%)" }}
      ></div>

      <div className="relative mx-auto max-w-7xl px-6 py-[70px] sm:px-8 lg:px-10 lg:py-[90px]">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {counters.map((item) => (
            <CounterCard key={item.title} item={item} start={start} />
          ))}
        </div>
      </div>
    </section>
  );
}
