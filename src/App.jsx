import { useState } from "react";

export default function App() {
  const servicos = [
    {
      nome: "Caixa Móvel",
      descricao: "Operação de caixa e controle financeiro durante eventos."
    },
    {
      nome: "Operação de Bares",
      descricao: "Gestão completa de bares e atendimento ao público."
    },
    {
      nome: "Receptivo",
      descricao: "Recepção profissional e orientação de convidados."
    },
    {
      nome: "Controle de Acesso",
      descricao: "Controle de entrada, credenciamento e organização."
    },
    {
      nome: "Produção Geral",
      descricao: "Apoio operacional completo para eventos."
    }
  ];

  const whatsappBase =
    "https://wa.me/5516997717776?text=";

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20 }}>
      {/* HEADER */}
      <header style={{ textAlign: "center", marginBottom: 40 }}>
        <h1>Illusion Produções</h1>
        <p>
          Prestação de serviços operacionais para eventos, shows,
          casamentos e corporativo
        </p>

        <div style={{ marginTop: 20 }}>
          <button
            onClick={() =>
              window.open(
                whatsappBase +
                  encodeURIComponent(
                    "Olá, gostaria de solicitar um orçamento para um evento."
                  ),
                "_blank"
              )
            }
            style={btnPrimary}
          >
            Solicitar Orçamento
          </button>

          <button
            onClick={() =>
              window.open(
                whatsappBase +
                  encodeURIComponent(
                    "Olá, preciso de serviços operacionais para um evento."
                  ),
                "_blank"
              )
            }
            style={btnOutline}
          >
            WhatsApp
          </button>
        </div>
      </header>

      {/* SERVIÇOS */}
      <section>
        <h2>Serviços</h2>

        <div style={grid}>
          {servicos.map((s, i) => (
            <div key={i} style={card}>
              <h3>{s.nome}</h3>
              <p>{s.descricao}</p>
              <button
                style={btnPrimary}
                onClick={() =>
                  window.open(
                    whatsappBase +
                      encodeURIComponent(
                        `Olá, tenho interesse no serviço: ${s.nome}`
                      ),
                    "_blank"
                  )
                }
              >
                Contratar
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ORÇAMENTO */}
      <section style={{ marginTop: 40 }}>
        <h2>Solicitar Orçamento</h2>

        <button
          style={{ ...btnPrimary, width: "100%" }}
          onClick={() =>
            window.open(
              whatsappBase +
                encodeURIComponent(
                  "Olá, gostaria de solicitar um orçamento.\n" +
                    "Tipo de evento:\n" +
                    "Data:\n" +
                    "Local:\n" +
                    "Serviços necessários:"
                ),
              "_blank"
            )
          }
        >
          Enviar Orçamento pelo WhatsApp
        </button>
      </section>

      {/* FOOTER */}
      <footer style={{ marginTop: 60, textAlign: "center", color: "#555" }}>
        © 2026 Illusion Produções
      </footer>
    </div>
  );
}

/* ESTILOS */
const btnPrimary = {
  padding: "10px 20px",
  backgroundColor: "#000",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  marginRight: 10
};

const btnOutline = {
  padding: "10px 20px",
  backgroundColor: "#fff",
  color: "#000",
  border: "2px solid #000",
  cursor: "pointer"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: 20,
  marginTop: 20
};

const card = {
  border: "1px solid #ccc",
  padding: 20
};
