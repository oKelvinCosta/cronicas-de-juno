# 08 — Narrativa, Lore e Elenco (*Ecos de Ymir*)

> Este documento é a **fonte canônica da história geral** do jogo.
> Os diálogos específicos de cada fase, direção de câmera, emotes e ramificações de Final vivem no código em [`src/data/dialogue.ts`](../../src/data/dialogue.ts).

---

## 1. Premissa (Visão *Ecos de Ymir*)

Há séculos, a humanidade ergueu reinos inteiros sobre os fragmentos do **Coração de Ymir** — relíquias vivas que sustentam cidades flutuantes como **Skadiheim** (onde ficam os **Platôs de Juno**) e alimentam a magia do mundo.

Quando um desses fragmentos começa a rachar, as grandes potências entram em colapso silencioso. No papel de recrutas descartáveis enviados para conter uma "infestação" nos aquedutos da capital de baixo, o esquadrão descobre que o verdadeiro inimigo não são os monstros — mas a disputa sangrenta pelo poder de absorver, selar ou estilhaçar o que restou do Coração.

### Tom & Referências
- **Tom:** fantasia tática adulta, melancólica e direta (*Tactics Ogre* + *Sword of Convallaria*).
- **Regra de escrita:** cenas curtas, ritmo ágil, zero parede de texto e **nenhuma dica de `[Tutorial]` misturada na história** (tutoriais visuais *spotlight* virão em camada separada, depois que a UI e as cenas estiverem fechadas).

---

## 2. As 3 Facções em Conflito

| Facção | Sede / Símbolo | Objetivo | Método & Custo Moral |
|---|---|---|---|
| **A Coroa de Valhold** | Capital de Baixo · Ouro & Azul | Centralizar todos os Fragmentos de Ymir para manter a ordem continental. | Silencia e sacrifica cidades periféricas e recrutas "descartáveis" para esconder as fissuras. |
| **Os Eruditos de Skadiheim** | Ilhas Flutuantes (Juno) · Ciano & Marfim | Fundir os Fragmentos para "elevar" a humanidade e manter as ilhas no ar. | Suga a energia vital da superfície — secando colheitas, adoece águas e corrompe a fauna. |
| **Os Quebradores de Correntes** | Subterrâneo & Fronteiras · Carmesim & Âmbar | Acreditam que os Fragmentos são uma maldição que escraviza o mundo. | Querem estilhaçar todos os núcleos — mesmo que isso derrube cidades inteiras do céu. |

---

## 3. Elenco Principal (Os Heróis `h1`–`h5`)

Os heróis mantêm suas classes evoluíveis no Nv 5 (ex.: Espadachim → Cavaleiro / Templário). O sistema de diálogos usa `heroId` para puxar o **nome canônico**, a **classe atual** e o **retrato evoluído**.

| ID | Nome Canônico | Classe Base (→ Evoluções) | Facção de Origem | Contexto & Arco |
|---|---|---|---|---|
| `h1` | **Aldric** | Espadachim (`Cavaleiro` / `Templário`) | Coroa de Valhold (baixa patente) | Órfão de um vilarejo drenado pela elevação de Skadiheim. Alistou-se por dívida na Guarda da Coroa para proteger a irmã. Acredita na ordem até ver os relatórios selados nos esgotos. |
| `h2` | **Talia** | Arqueira (`Caçadora` / `Druida`) | Fronteira / Neutra | Ex-batedora da borda dos aquedutos. Sente os "ecos" da terra e percebe antes de todos que o ar e a água mudam perto das fendas do Fragmento. |
| `h3` | **Helena** | Noviça (`Sacerdotisa` / `Monge`) | Clero de Skadiheim (desertora) | Criada nos altares superiores, desceu à superfície ao descobrir que as "preces de sustentação" drenam o vigor de quem vive abaixo das nuvens. |
| `h4` | **Dante** | Gatuno (`Assassino` / `Corsário`) | Quebradores de Correntes | Infiltrado rebelde que se junta na **Fase 3 (Comportas de Bronze)** fingindo ser saqueador. Entra em choque com o pragmatismo de Aldric, mas salva o grupo com bombas e atalhos. |
| `h5` | **Bram** | Mago (`Arquimago` / `Alquimista`) | Eruditos de Skadiheim (expulso) | Aprendiz que descobriu que a rachadura no Fragmento sob Valhold foi *provocada* para forçar uma fusão. Junta-se na **Fase 6 (Fosso do Rei)** carregando o selo de prova. |

---

## 4. Antagonistas & NPCs-Chave

| Personagem | Sprite / Retrato | Facção | Papel & Fase |
|---|---|---|---|
| **Emissário Varek** | *(citado em ordens seladas)* | Coroa de Valhold | Oficial que despachou o trio aos aquedutos com ordens de "não deixar testemunhas". |
| **Capataz Ferrugem** | `sewer-goblin` | Contrabandista / Valhold | **Esgoto V — Cisterna dos Ratos.** Lidera os catadores que revendem sucata rúnica roubada das comportas para oficiais corruptos. |
| **Rei dos Esgotos (Coroa-de-Cinza)** | `rat-king` | Corrompido pelo Fragmento | **Esgoto VI — Fosso do Rei.** Besta que devorou lascas vazadas do Coração de Ymir e ganhou inteligência sombria, governando o subsolo. |
| **Veyra, Rainha do Vento** | `harpy-queen` | Guardiã de Juno (Neutra) | **Juno I — Penhasco das Harpias.** Defende a borda das ilhas contra "os de baixo", enlouquecida pela ressonância do Fragmento rachado. |
| **Thalassa, Soberana Tempestade** | `harpy-storm` | Guardiã de Juno (Neutra) | **Juno II — Ponte dos Ventos.** Tenente de Veyra que vigia as travessias celestes contra batedores dos Eruditos e da Coroa. |
| **Matriarca Vaelis** | `harpy-queen` | Guardiã de Juno (Neutra) | **Juno III — Altar do Céu Partido.** Última soberana das harpias; revela no fim da luta que tentava *impedir* Skadiheim de arrancar o altar. |
| **Arquimago Orpheus** | `cloud-mage` | Eruditos de Skadiheim | **Juno IV — Cidadela das Nuvens.** Despertou os golens de calcário para selar o caminho até que a fusão fosse concluída. |
| **Lorde Kaelen (Soberano do Crepúsculo)** | `cloud-mage` | Eruditos de Skadiheim | **Juno V — Santuário do Crepúsculo.** Emissário de elite no disco solar. Ao cair, o núcleo exposto força o esquadrão a escolher entre os **2 Finais da Demo**. |

---

## 5. Estrutura da Campanha (11 Fases — Demo / Vertical Slice)

### Ato I — Os Aquedutos de Valhold (Esgoto · Fases 1–6)
1. **Grade de Entrada (`esgoto-1-grade`):** Aldric, Talia e Helena descem ao Dreno Sul sob ordem de "limpeza". A água cheira a ozônio arcano — não é uma simples praga. *(Outro: Talia encontra uma lasca morna de Ymir com o brasão de Skadiheim.)*
2. **Canal Submerso (`esgoto-2-canal`):** Goblins catadores disputam as pontes e usam sucata rúnica. Eles gritam que "os de cima" começaram a jogar o veneno no canal.
3. **Comportas de Bronze (`esgoto-3-comportas`):** **Dante (`h4`)** se junta ao esquadrão nas comportas alagadas e planta a primeira semente sobre os *Quebradores de Correntes*.
4. **Passarela das Sombras (`esgoto-4-passarela`):** O grupo atravessa o fosso de manutenção onde caixotes da Coroa eram despejados em segredo. *(Outro dramático: um Fragmento Vivo rompe o caixote, desperta as 2ªs Classes no Nv 5 e abre a escolha moral **Absorver por Completo** vs **Conter e Repartir**.)*
5. **Cisterna dos Ratos (`esgoto-5-cisterna`):** **Capataz Ferrugem** revela que recebeu ouro de Varek para selar a passagem e deixar o problema "sumir" junto com os recrutas.
6. **Fosso do Rei dos Esgotos (`esgoto-6-fosso-hidra`):** **Bram (`h5`)** aparece com a chave do elevador arcano e revela a origem da mutação do **Coroa-de-Cinza**. *(Outro: escolha moral **A Prova de Varek** — **Vazar a Prova** vs **Guardar a Prova**, com eco imediato na entrada de Juno I e bônus leves registrados no Códice.)*

### Ato II — A Ascensão a Skadiheim (Platôs de Juno · Fases 7–11)
7. **Penhasco das Harpias (`cliff-of-harpies`):** Ao emergir nas nuvens, o esquadrão encontra o céu partido e **Veyra**, furiosa com qualquer criatura que carregue o eco de Ymir. *(Outro: a coroa da harpia vibra em sincronia com o Fragmento.)*
8. **Ponte dos Ventos (`broken-wind-bridge`):** **Thalassa** tenta cortar a travessia antes que o grupo alcance os altares dos Eruditos. Bram confirma que os raios alimentam as turbinas de Skadiheim.
9. **Altar do Céu Partido (`shattered-sky-altar`):** **Matriarca Vaelis** defende o zigurate — não por ódio, mas porque sabe que o altar é o único pino que impede a queda da drenagem sobre a superfície. *(Outro: antes de tombar, Vaelis avisa que o verdadeiro inimigo está na Cidadela.)*
10. **Cidadela das Nuvens (`stage4-cidadela`):** **Arquimago Orpheus** ativa os Golens de Pedra para impedir que "rebeldes e desertores" toquem no núcleo antes do ritual de fusão.
11. **Santuário do Crepúsculo (`stage5-santuario`):** **Lorde Kaelen** aguarda sobre o disco solar diante do Fragmento exposto. Após a vitória, o jogador decide o destino de Skadiheim e da superfície.

---

## 6. Os 2 Finais da Demo (Rejogabilidade)

Ao concluir **Santuário do Crepúsculo (`stage5-santuario`)**, uma escolha narrativa aparece antes do resultado final (salva em `SaveData.demoEnding`):

- **Final A — Os Novos Pilares (`pillars` · Ordem / Skadiheim):**
  O esquadrão canaliza a fusão para estabilizar a ilha flutuante. Skadiheim é salva da queda, mas Aldric, Talia, Helena, Dante e Bram tornam-se **armas vivas da elite arcana**, encarregados de "recolher" o próximo Fragmento no continente.
- **Final B — A Queda das Correntes (`chains` · Ruptura / Rebelião):**
  O esquadrão sobrecarrega o núcleo para estilhaçar o selo. Skadiheim perde o poder de sugar a energia vital da superfície — e os cinco viram **inimigos públicos**, fugindo para reunir outros portadores de Fragmentos nas terras industriais, florestas antigas e ruínas submersas.

---

## 7. Roadmap de Escala Pós-Demo (Visão)
Skadiheim / Juno é **1 de 4 regiões continentais** planejadas:
1. **Skadiheim (Ilhas Flutuantes)** — arco da Demo.
2. **Terras Industriais de Valhold** — fundições a vapor movidas a lascas do Coração.
3. **Florestas Antigas** — raízes que guardam os ecos mais velhos de Ymir.
4. **Ruínas Submersas** — o berço original da primeira fratura.

---

## 8. Convenções Técnicas de Cena (Implementação)
- **Fluxo:** `Preview (Posicionamento)` → *fade* curto → `Banner do Capítulo` → `Cena Narrativa (câmera suave + emotes + música reduzida + [Pular])` → `Início da Batalha (HUD + música 100%)`.
- **Replay:** `SaveData.seenIntros` e `SaveData.seenOutros` evitam repetição automática em replays; o menu `☰` do **Preview** inclui **🎬 Ver Cena** para rever a introdução a qualquer momento.
- **Tutorial separado:** o futuro módulo de janelas abertas (*spotlight*) deve rodar **depois** da cena narrativa terminar, sem misturar texto de instrução dentro de `STAGE_NARRATIVES`.
