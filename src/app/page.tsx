"use client";
import { useState } from "react";

type ArvoreType = {
  id: number;
  tamanho: number;
  cliquesAposMax: number;
  cliquesEscurecendo: number;
  estado: "crescendo" | "madura" | "broto";
};


function Arvore({ arvore, onClick }: { arvore: ArvoreType; onClick: () => void }) {
  if (arvore.estado === "broto") {
    return (
      <div onClick={onClick} className="flex flex-col items-center cursor-pointer hover:scale-110 transition-transform">
        <span className="text-sm mb-1">🌱 Broto</span>
        <div className="w-6 h-6 bg-green-400 rounded-full cursor-pointer"></div>
      </div>
    );
  }
  const isMadura = arvore.estado === "madura";
  const escurecendo = Math.min(arvore.cliquesEscurecendo, 5);

  const cor = isMadura ? `rgb(${Math.max(20, 34 - escurecendo * 6)}, ${Math.max(60, 139 - escurecendo * 12)}, 34)` : "#22c55e";
  return (
    <div onClick={onClick} className="flex flex-col items-center cursor-pointer hover:scale-110 transition-transform">
      <span className="text-sm mb-1 text-center">Árvore {arvore.estado === "madura" ? "(madura)" : ""} <br /> Tamanho: {arvore.tamanho}</span>

      {/* Copa da árvore */}
      <div style={{
        width: `${arvore.tamanho * 10 + 10}px`,
        height: `${arvore.tamanho * 10 + 10}px`,
        backgroundColor: cor,
      }}
        className="shadow-md"
      />
      {/* Tronco da árvore */}
      <div style={{
        width: `${arvore.tamanho * 1 + 5}px`,
        height: `${arvore.tamanho * 10 + 10}px`,
        backgroundColor: "#8b5a2b",
      }}
        className="shadow-md"
      />
    </div>
  )
}

export default function Home() {
  const [arvores, setArvores] = useState<ArvoreType[]>([
    {
      id: 1,
      tamanho: 1,
      cliquesAposMax: 0,
      cliquesEscurecendo: 0,
      estado: "crescendo",
    },
  ]);
  const [totalArvoresCriadas, setTotalArvoresCriadas] = useState(1);

  function handleClick(id: number) {
    setArvores((prevArvores) => {
      const index = prevArvores.findIndex((a) => a.id === id);
      if (index === -1) return prevArvores;

      const arvore = prevArvores[index];

      // Broto → vira árvore
      if (arvore.estado === "broto") {
        const novasArvores = [...prevArvores];
        novasArvores[index] = {
          ...arvore,
          estado: "crescendo" as const,
          tamanho: 1,
          cliquesAposMax: 0,
          cliquesEscurecendo: 0,
        };

        // Atualiza o total de árvores criadas de forma segura
        setTotalArvoresCriadas((prevTotal) => prevTotal + 1);

        return novasArvores;
      }

      // Crescendo (tamanho 1 até 10)
      if (arvore.estado === "crescendo" && arvore.tamanho < 10) {
        const novoTamanho = arvore.tamanho + 1;

        const novasArvores = prevArvores.map((a, i) =>
          i === index
            ? {
              ...a,
              tamanho: novoTamanho,
              estado: (novoTamanho === 10 ? "madura" : "crescendo") as "madura" | "crescendo",
            }
            : a
        );

        return novasArvores;
      }

      // Árvore madura (cliques após o máximo)
      if (arvore.estado === "madura") {
        let novasArvores = [...prevArvores];
        const cliquesAposMaxNovo = arvore.cliquesAposMax + 1;
        const cliquesEscurecendoNovo = arvore.cliquesEscurecendo + 1;

        novasArvores[index] = {
          ...arvore,
          cliquesAposMax: cliquesAposMaxNovo,
          cliquesEscurecendo: cliquesEscurecendoNovo,
        };

        // Criar broto a cada 3 cliques (limite de 5 árvores vivas)
        const arvoresVivas = novasArvores.filter((a) => a.estado !== "broto").length;
        const brotosExistentes = novasArvores.filter((a) => a.estado === "broto").length;

        const podeCriarBroto =
          cliquesAposMaxNovo % 3 === 0 &&
          arvoresVivas < 5 &&
          brotosExistentes < 4; // Limite de 4 brotos para garantir que não ultrapasse 5 árvores vivas
          
        if (podeCriarBroto) {
          novasArvores = [
            ...novasArvores,
            {
              id: Date.now(),
              tamanho: 0,
              cliquesAposMax: 0,
              cliquesEscurecendo: 0,
              estado: "broto" as const,
            },
          ];
        }

        // Morrer após 5 cliques escurecendo (não pode ser a última árvore viva)
        if (cliquesEscurecendoNovo >= 5 && arvoresVivas > 1) {
          novasArvores = novasArvores.filter((a) => a.id !== id);
        }

        return novasArvores;
      }

      return prevArvores;
    });
  }

  return (

    <div className="flex gap-6 justify-center items-center h-screen flex-wrap">
      <div className="absolute top-4 left-4 flex flex-col4">
        <span>🌲 Árvores vivas: {arvores.filter(a => a.estado !== "broto").length}</span>
        <span>📊 Total criadas: {totalArvoresCriadas}</span>
      </div>
      {arvores.map((arvore) => (
        <Arvore
          key={arvore.id}
          arvore={arvore}
          onClick={() => handleClick(arvore.id)}
        />
      ))}
    </div>
  );
}
