"use client"

import { useState, useEffect } from 'react';

export default function ProductsPage() {
    // 1. Criando as variáveis de estado
    const [products, setProducts] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [error, setError] = useState(null);

    // 2. A "ponte" que busca os dados no Python quando a página carrega
    useEffect(() => {
        fetch("http://127.0.0.1:5000/products")
            .then((response) => response.json())
            .then(
                (json) => {
                    setIsLoaded(true);
                    setProducts(json); // Guarda as canecas vindas do Flask
                },
                (error) => {
                    setIsLoaded(true);
                    setError(error); // Guarda o erro se o Python estiver desligado
                }
            );
    }, []);

    // 3. Lógica de exibição (Condicionais)
    if (error) {
        return <div style={{ padding: '40px' }}>Erro: {error.message}</div>;
    }

    if (!isLoaded) {
        return <div style={{ padding: '40px' }}>Carregando produtos...</div>;
    }

    return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
            <h1>Página de Produtos</h1>
            <hr />
            <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                {products.map((produto, index) => (
                    <div key={index} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
                        <h3>{produto.title}</h3>
                        <p>Preço: R$ {produto.amount}</p>
                        <small>Ou {produto.installments.number}x de R$ {produto.installments.total}</small>
                        <br />
                        <button style={{ marginTop: '10px', cursor: 'pointer' }}>Comprar</button>
                    </div>
                ))}
            </div>
        </div>
    );
}