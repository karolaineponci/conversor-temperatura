# 🌡️ Conversor de Temperatura

Conversor de temperatura entre **Celsius (°C)**, **Fahrenheit (°F)** e **Kelvin (K)**, com conversão em tempo real em qualquer direção.

Projeto desenvolvido a partir de um tema sorteado nos encontros da faculdade (UNEMAT, Campus de Sinop), como atividade de horas complementares.

🔗 **Demonstração:** https://karolaineponci.github.io/conversor-temperatura/

## ✨ Funcionalidades

- Três campos sincronizados (°C, °F e K): ao digitar em um, os outros se atualizam na hora
- Seletor **"Converter para"** que define a unidade exibida em destaque no quadro de resultado
- Troca automática do destino quando você começa a digitar na unidade que estava selecionada
- Setinhas para aumentar ou diminuir a temperatura em 1 grau
- Barra de temperatura em degradê, com um marcador que acompanha o valor (de −20 °C a 120 °C)
- Aceita vírgula ou ponto como separador decimal
- Aviso para valores **abaixo do zero absoluto** (0 K, −273,15 °C ou −459,67 °F)
- Layout responsivo, para computador e celular

## 🧮 Como a conversão funciona

Toda conversão passa por Celsius. Cada unidade sabe converter **para** °C e **a partir de** °C:

| Unidade | Para Celsius | De Celsius |
|---|---|---|
| Celsius | `C` | `C` |
| Fahrenheit | `(F − 32) × 5/9` | `C × 9/5 + 32` |
| Kelvin | `K − 273,15` | `C + 273,15` |

Assim, para ir de K para °F, o valor vai de Kelvin para Celsius e depois de Celsius para Fahrenheit. Com isso bastam 6 fórmulas simples para cobrir todos os pares, e adicionar uma nova unidade exige só acrescentar uma entrada.

## 🛠️ Tecnologias

- HTML5
- CSS3
- JavaScript (sem bibliotecas ou frameworks)
- GitHub Pages para a publicação

## 📁 Estrutura

```
conversor-temperatura/
├── index.html   # estrutura da página
├── style.css    # estilos e responsividade
├── script.js    # lógica de conversão
└── README.md
```

## ▶️ Como executar localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/karolaineponci/conversor-temperatura.git
   ```
2. Abra a pasta do projeto.
3. Abra o arquivo `index.html` no navegador (ou use a extensão Live Server do VS Code).

Não há dependências para instalar.

## 👩‍💻 Autora

**Karolaine Ponci dos Santos**

[GitHub](https://github.com/karolaineponci)
