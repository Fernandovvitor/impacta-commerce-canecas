"use client" // ESSA LINHA É OBRIGATÓRIA para usar useState no Next.js!

import { useState } from 'react';

export default function Home() {
  // Aqui criamos o estado: o valor (count) e a função que muda ele (setCount)
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1); // Avisa o React: "Soma 1 e atualiza a tela!"
  }

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Bem-vindo ao Impacta Commerce</h1>
      <p>O valor do contador é: <strong>{count}</strong></p>
      
      <button 
        onClick={increment}
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        Incrementar
      </button>
    </div>
  );
}