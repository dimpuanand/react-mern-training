import React, { useContext } from "react";
import { CounterContext } from "../contexts/CounterContextProvider";

function C() {

  const { x, counter1, incrementX } = useContext(CounterContext);

  return (
    <div className="card">
      <h3>Component C</h3>

      <p>X : {x}</p>

      <button onClick={incrementX}>
        Increment X
      </button>

      <p>Counter : {counter1}</p>
    </div>
  );
}

export default C;