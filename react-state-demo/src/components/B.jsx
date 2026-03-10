import React, { useContext } from "react";
import { CounterContext } from "../contexts/CounterContextProvider";

function B() {

  const { counter1, counter2, changeCounter2 } = useContext(CounterContext);

  return (
    <div className="card">
      <h3>Component B</h3>

      <p>Counter1 : {counter1}</p>
      <p>Counter2 : {counter2}</p>

      <button onClick={changeCounter2}>
        Change Counter2
      </button>
    </div>
  );
}

export default B;