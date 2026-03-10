import React, { useContext } from "react";
import { CounterContext } from "../contexts/CounterContextProvider";

function A() {

  const { counter1, counter2, incrementCounter1 } = useContext(CounterContext);

  return (
    <div className="card">
      <h3>Component A</h3>

      <p>Counter1 : {counter1}</p>
      <p>Counter2 : {counter2}</p>

      <button onClick={incrementCounter1}>
        Change Counter1
      </button>
    </div>
  );
}

export default A;