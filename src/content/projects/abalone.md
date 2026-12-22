---
title: Abalone AI
description: A Pygame implementation of Abalone with move-generation logic, a graphical game interface, and five experimental AI players.
repository: https://github.com/JonnyTwist/AbaloneProject
featured: false
draft: false
technologies:
  - Python
  - Pygame
  - C++17
introMedia:
  type: video
  src: assets/projects/abalone/gameplay.mp4
  poster: assets/projects/abalone/board.png
  alt: Live Abalone gameplay in the Pygame interface, showing the hex board and move history.
  caption: "Gameplay shown at normal speed: this recording is not sped up. The muted video loops automatically when motion is allowed; use the player controls to pause or replay."
  autoplay: true
  loop: true
media:
  - type: image
    src: assets/projects/abalone/board.png
    alt: Abalone game in progress with a hexagonal board, AI move suggestion, timer, and move history.
    caption: The Pygame interface combines the board, timer, suggested move, manual move entry, and history.
thumbnail:
  src: assets/projects/abalone/board.png
  alt: Black and white marbles on the Abalone hex board in the Pygame interface.
---

## Overview

Abalone is a two-player strategy game played on a hexagonal board. Players move groups of up to three marbles and can push smaller opposing groups toward the edge, with the goal of pushing six marbles from the board.

Our team built a complete, playable implementation in Python and Pygame, including three starting layouts, human and AI players, move history, timers, and an interface for configuring matches. The project also contains five different AI approaches, allowing us to compare hand-designed evaluations and search strategies against the same Abalone rules.

## How it works

The application separates the 61-cell board representation and game rules from the Pygame interface and AI decision-making code.

The engine represents each board as a collection of valid hex positions with a player or empty state. It converts between the board's internal coordinates and human-readable notation, so each move can be shown in a familiar format such as `A1, A2, A3 -> E`. The move generator finds single-marble moves, inline moves, broadside moves, and legal push moves. It also keeps track of captures and supports applying and undoing moves during search and play.

The Pygame interface renders the board and move history, presents the available player configurations, and handles human input. It also tracks turn and game timers, pauses and resets the match, and runs AI move selection in a separate thread so the interface remains responsive while an AI searches.

### Search and evaluation

Four AI profiles share a Python search engine based on negamax-style minimax with alpha-beta pruning. The engine searches iteratively under a time limit, caches previously evaluated positions in a transposition table, orders promising moves first, and applies late-move reductions to reduce less relevant branches. It uses make/undo operations to explore candidate positions without rebuilding the board at every node.

The profiles differ primarily in their evaluation functions. Each heuristic estimates whether a position favors one player by considering features such as:

- Captured or remaining marbles
- Center control
- Marble cohesion and formations
- Push opportunities
- Edge danger
- Threats and mobility

These features are weighted to express a playing style or strategic priority. Deeper search allows an AI to anticipate more consequences, while stronger move ordering and pruning help it reach those depths with less work.

Marvin is the separate C++17 implementation and the team's final competition AI. It uses recursive negamax search with alpha-beta pruning, transposition caching, move ordering, and an 11-feature weighted heuristic. The evaluator assesses material, center control, compactness, friendly support, edge danger, fragmentation, threats, mobility, volatility, and repetition potential. Because it is compiled as native code and operates on a fixed-size board representation, Marvin's implementation is more technically distinct from the four Python profiles.

The four Python profiles are not independent search algorithms. They use the same underlying engine and experiment with different evaluation weights or a different weighted feature set. Marvin is the more substantial implementation difference, although all five AIs exchange moves through the same game interface and rule system.

## The five AI approaches

| AI | Approach |
|---|---|
| **Default AI** | The shared Python search with a balanced five-feature heuristic covering marbles, center control, cohesion, formation, and push opportunities. |
| **Jonny AI** | The shared Python search with custom weights that place more emphasis on center position and cohesion. |
| **Jaden AI** | The shared Python search with custom weights emphasizing center control and formations while reducing the relative marble weight. |
| **Justin AI** | The shared Python search with a different feature set covering captures, center position, edge safety, cohesion, and legal-move mobility. |
| **Marvin AI** | The C++17 search implementation with a richer 11-feature evaluator. This was the team's selected competition AI. |

These implementations turned the project into more than a set of examples of minimax. They gave the team a way to test how evaluation choices, search implementation, and response time affect decisions in the same game.

## My contributions

I contributed across both the core game implementation and the player experience:

- **Legal move generation:** Worked on generating every valid move for a player at any reachable board position, including single marbles, group moves, and push moves.
- **Pygame board interface:** Developed the Pygame representation of the Abalone board.
- **Timer:** Implemented the game timer and its Pygame interface, including turn and total-time tracking.
- **Pause and undo:** Worked on pausing play and undoing moves.
- **AI experimentation:** Developed an AI implementation that was tested alongside the team's other AI approaches. It was not selected as the final competition player.
- **Move notation and manual input:** Created the coordinate-based notation used for moves, such as `A1, A2, A3 -> E`. I also implemented an initial version of manual move entry and applied entered moves to the interface and board state. I did not implement the later click-based automatic filling of notation.

My work on move generation required the same move rules to remain reliable as the board changed during play, rather than only validating particular starting positions. That work supplied the legal-move foundation used by the interface and AI search.

## Engineering challenges

### Balancing the rules, state, and search

A move generator does not only need to find attractive moves. It must preserve the board state, enforce group size and direction rules, handle sumito pushes correctly, and avoid including moves that leave the moving marbles on invalid cells.

Both search implementations address this by exploring moves on a mutable board and restoring the previous state after each candidate. The Python engine stores snapshots during undo/search, while Marvin uses a fixed-size C++ board representation and snapshots it for backtracking.

### Managing the search tree

Abalone has a large branching factor, and a straightforward minimax implementation becomes expensive quickly. Iterative deepening allowed the Python AIs to find useful results within a time budget, while alpha-beta pruning, move ordering, transposition caching, and late-move reductions reduced the amount of work required.

Marvin's native implementation avoids the overhead of a Python search loop and carries a richer evaluator. It still depends on the same fundamental trade-off: deeper search can improve move quality, but evaluating more positions costs more time.

### Designing useful heuristics

No heuristic perfectly describes an Abalone position. A large marble advantage is important, but center control, cohesion, formation, edge exposure, and push potential can also affect the result. Experimenting with different weights gave the team several different playing profiles and showed how even a fixed search engine can make substantially different decisions as the evaluation changes.

## Results and limitations

In the original course competition, our team selected Marvin and placed **second among five teams**. This result is separate from the later, bounded checks run against the current checkout.

In the later audit, all five selectable AIs returned legal moves on three test positions under a 0.5-second search budget, and each move applied and undid without changing the source board. Marvin's current C++ source reached nominal depth 4 in those checks; the Python profiles reached depths 1–2. These small tests assess move validity and search behavior, not overall playing strength.

Eight additional, capped AI-versus-AI games ended at 40 plies without a terminal win, which is not enough to rank the players. The checked-in Marvin executable also differs from its current C++ source (depth 3 versus 4 in the same opening check), and the automated move-test module currently fails on import. These are limitations of the checkout, not evidence about the course result.

## What I learned

This project strengthened my understanding of game-state representation, legal move generation, search algorithms, heuristic evaluation, and the practical cost of making an AI more accurate. It also showed that a game AI is a complete system: move correctness and state restoration must be reliable before search quality matters, and adding a deeper search is only useful if the interface and execution path can support the extra work.

The experience also demonstrated the trade-offs between implementation clarity and performance. A Python search engine made it easier to experiment with multiple profiles, while Marvin's C++ implementation showed how a native representation and search loop could improve the efficiency of a fixed-depth player.

