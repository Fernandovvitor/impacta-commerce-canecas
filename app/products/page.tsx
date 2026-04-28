"use client"

export default function ProductsPage() {
  const json_products = [
    {
      title: "Caneca Personalizada de Porcelana",
      amount: 123.45,
      installments: { number: 3, total: 41.15 }
    },
    {
      title: "Caneca de Tulipa",
      amount: 123.45,
      installments: { number: 3, total: 41.15 }

    },
    { 
      title: "Caneca do nal do canal",
      amount: 123.45,
      installments: { number: 3, total: 41.15 }
    }
  
];
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Página de Produtos</h1>
      <hr />
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        {json_products.map((produto, index) => (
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