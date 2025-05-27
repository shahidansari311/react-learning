import { useEffect, useRef, useState } from "react";
import addNotification from "react-push-notification";

function App() {
  const [timer, setTimer] = useState(0);
  const [active, setActive] = useState(false);
  const [pause, setpause] = useState(false);
  const [inputMinutes, setInputMinutes] = useState("");
  const intervalref = useRef(null);

  // const handleTime = (e) => {
  //   e.preventDefault();
  //   setTimer(parseInt(e.target.value) * 60);
  // };

  const formattime = () => {
    const min = String(Math.floor(timer / 60)).padStart(2, "0");
    const sec = String(timer % 60).padStart(2, "0");
    return `${min} : ${sec}`;
  };

  const handlestart = () => {
    if (!active && inputMinutes) {
      setTimer(parseInt(inputMinutes) * 60);
    }
    setActive(true);
    setpause(false);
  };

  useEffect(() => {
    if (active && !pause && timer > 0) {
      if (intervalref.current) clearInterval(intervalref.current);
      intervalref.current = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    if (timer === 0 && active) {
      clearInterval(intervalref.current);
      intervalref.current = null;
      setActive(false);
      // alert("Time is Up!");
      addNotification({
                  title: 'Timer',
                  message: 'Time is Up!',
                  duration: 2000,
                  theme: 'darkblue',
                  native: true 
              });
    }
    return () => clearInterval(intervalref.current);
  }, [active, pause, timer]);

  const handlepause = () => {
    setpause(!pause);
  };

  const handlereset = () => {
    clearInterval(intervalref.current);
    setActive(false);
    setpause(false);
    setTimer(0);
  };

  return (
    <div className="container place-self-center mt-40">
      <div>
        <h1 className=" place-self-center text-3xl font-bold">
          Countdown Timer
        </h1>
        <div className="place-self-center">
          <input
            className="place-self-center border-1 m-4 pl-4"
            type="number"
            min="1"
            value={inputMinutes}
            onChange={(e) => setInputMinutes(e.target.value)}
            placeholder="Enter time..."
            disabled={active && !pause}
          />
        </div>
        <h2 className="place-self-center mt-4 mb-4 text-4xl">{formattime()}</h2>
      </div>

      <div className="place-self-center">
        <button
          className="border-1 bg-blue-400 text-white p-3 mr-4 rounded-[10px] hover:bg-blue-600"
          onClick={handlestart}
          disabled={active && !pause}
        >
          Start
        </button>
        <button
          className="border-1 bg-blue-400 text-white p-3 hover:bg-blue-600 rounded-[10px] "
          onClick={handlepause}
          disabled={!active}
        >
          {!pause ? "pause" : "Resume"}
        </button>
        <button
          className="border-1 bg-blue-400 text-white p-3 rounded-[10px] ml-4 hover:bg-blue-600"
          onClick={handlereset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
