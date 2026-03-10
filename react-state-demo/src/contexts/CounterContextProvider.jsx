import React, { createContext, useState } from "react";

export const CounterContext = createContext();

const ContextProvider = ({ children }) => {

  const [counter1, setCounter1] = useState(100);
  const [counter2, setCounter2] = useState(200);
  const [x, setX] = useState(20);

  const incrementCounter1 = () => {
    setCounter1(counter1 + 1);
  };

  const changeCounter2 = () => {
    setCounter2(counter2 + 10);
  };

  const incrementX = () => {
    setX(x + 1);
  };

  return (
    <CounterContext.Provider
      value={{
        counter1,
        counter2,
        x,
        incrementCounter1,
        changeCounter2,
        incrementX
      }}
    >
      {children}
    </CounterContext.Provider>
  );
};

export default ContextProvider;