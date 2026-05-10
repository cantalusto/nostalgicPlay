# nostalgic.exe

> *saudades de quando a internet era bonita.*

Um site interativo dedicado à nostalgia — fitas cassete que tocam de verdade, polaroids que você arrasta, MSN Messenger funcional, Windows Vista em vidro líquido, e um cofre secreto escondido em algum lugar.

```
┌──────────────────────────────────────────┐
│  saudade. ♡        Início  MSN  Desktop  │
│ ──────────────────────────────────────── │
│                                          │
│      Antes da pressa,                    │
│      havia silêncio.                     │
│                                          │
│        ▮ Você lembra?                    │
│                                          │
└──────────────────────────────────────────┘
```

---

## ✦ As páginas

### 🎞️ Início — *saudade*
A homepage. Vídeo CRT com sépia e flicker, headline tipográfica, e abaixo:

- **Polaroids arrastáveis** — sete fotos da memória, espalhadas pela mesa. Pega, joga em outro canto.
- **Seletor de década** — 70s · 80s · 90s · 00s — clique e o cheiro da página muda.
- **Mixtape funcional** — pressione PLAY e a fita gira *de verdade*. Cada faixa toca uma melodia única gerada via Web Audio (osciladores + chiado de fita). Botão VIRAR alterna entre Lado A e Lado B.
- **Diário** — caderno pautado com letra à mão. Escreva o que não quer esquecer; salva no `localStorage` e vira um cartão guardado na gaveta.

### 💬 MSN — *Windows Live Messenger*
Réplica jogável do MSN clássico:

- Tela de login com avatar verde balançando
- 6 contatos com nicks zoadinhos da época (`•·.·´¯`·.·• LucaS •·.·´¯`·.·•`, `j0ãão zikA`, `Mãe`, etc.)
- Status do usuário editável (Online / Ausente / Ocupado / Offline)
- Chat com auto-respostas roteirizadas, indicador "está digitando…"
- **Emoticons clássicos** (`:)` `(L)` `(H)` `(F)` `(*)` viram emoji ao enviar)
- Botão **NUDGE** que sacode a janela inteira
- Input em Comic Sans, claro

### 🖥️ Desktop — *Windows Vista*
Área de trabalho Frutiger Aero com janelas de verdade:

- 5 ícones duplo-clicáveis abrem janelas arrastáveis com z-index dinâmico
- **Bloco de notas** — escreve, salva auto no localStorage
- **Windows Media Player** — equalizador animado tocando *All Star*
- **Winamp 2.95** — terminal verde, "it really whips the llama's ass"
- **Internet Explorer** — barra de endereço, histórico, animação de carregamento
- **MS Paint** — canvas, paleta de cores, espessura, limpar
- Taskbar Vista glass com botão Iniciar funcional e relógio

### 🐠 Aquário — *Frutiger Aero*
Showcase da estética: vidro, água, peixes nadando atravessando a tela. Cole smileys onde quiser, arraste pra reposicionar, persiste entre sessões. Estoura bolhas com efeito ripple. Botões Aero glossy de 4-stop gradient.

---

## ✦ Detalhes da estética

| Elemento | Como foi feito |
|---|---|
| **Glass Aero** | `backdrop-filter: blur(14px) saturate(1.4)` + triple inset shadow |
| **Botões glossy** | Gradient de 4 paradas com hard cut em 50% + glint top |
| **Bolhas flutuantes** | SVG noise + `radial-gradient` + animação `float-up` |
| **Scanlines CRT** | `repeating-linear-gradient` 1px + vinheta radial |
| **Filme grão** | SVG `feTurbulence` em `mix-blend-mode: multiply` |
| **Áudio mixtape** | Web Audio API, oscilador `triangle` + buffer noise |
| **Drag** | `motion/react` com `MotionValue` persistente |

---

## ✦ Stack

```
React 19  ·  TypeScript  ·  Vite  ·  Tailwind v4  ·  motion/react
```

Tudo client-side. Sem backend, sem banco. O que você escreve fica no seu `localStorage`.

---

## ✦ Como rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # produção em dist/
```

---

## ✦ Estrutura

```
src/
├── App.tsx                  # roteador entre páginas
├── index.css                # tema Tailwind + utilities Aero/CRT
├── components/
│   ├── Navbar.tsx           # navegação glass
│   ├── Bubbles.tsx          # bolhas Aero reutilizáveis
│   └── SecretVault.tsx      # 🤫
└── pages/
    ├── Home.tsx             # Hero, polaroids, década, mixtape, diário
    ├── MSN.tsx              # Windows Live Messenger
    ├── Desktop.tsx          # Vista desktop com janelas arrastáveis
    └── Aero.tsx             # Aquário Frutiger Aero
```

---

## ✦ Tipografias

- **Instrument Serif** — para os títulos italianizantes
- **Inter** — para o corpo
- **Caveat** — para a letra à mão (polaroids, diário, surpresa)
- **VT323** — para terminais e timestamps
- **Press Start 2P** — para os botões pixel da década
- **Nokia Cellphone FC Small** — para a tela do Nokia 3310 do hero

---

## ✦ Há um segredo

Em algum lugar deste site existe um cofre. Só uma pessoa sabe a chave. ♡

---

<p align="center">
<i>feito com saudade.</i>
</p>
