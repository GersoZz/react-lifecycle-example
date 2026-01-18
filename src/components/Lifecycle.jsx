import { useEffect, useState } from "react";

function Lifecycle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Componente Montado");

    return () => {
      console.log("Componente Desmontado");
    };
  }, []);

  useEffect(() => {
    if (count > 0) {
      console.log("Componente Actualizado");
      console.log("🚀 ~ Lifecycle ~ count:", count);
    }
  }, [count]);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
    </div>
  );
}

export default Lifecycle;
