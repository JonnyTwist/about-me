---
title: COMP2522 Term Project
description: Three independent Java games, including a personal Tablut and chess hybrid with shared, randomized movement rules.
repository: https://github.com/JonnyTwist/Comp2522TermProject
featured: false
draft: false
technologies:
  - Java
  - JavaFX
  - JUnit 5
thumbnail:
  src: assets/projects/comp2522-term-project/tablut-board.png
  alt: Tablut x Chess board showing the current and upcoming shared movement patterns.
---

## Overview

For my COMP2522 term project in BCIT's Computer Systems Technology program, I built three Java games: a geography quiz, a number-placement puzzle, and a two-player board game. They share a console menu and a common launch contract, but each game has its own rules and state.

The WordGame and NumberGame followed instructor-provided requirements. For the personal game, I combined two games I enjoy: chess and Tablut, which I first encountered inside *Mount & Blade II: Bannerlord*. The hybrid idea was my own, though. This project gave me one of my first substantial chances to apply object-oriented programming across a larger Java codebase.

## One launcher, three independent games

Each game implements a `Playable` interface with a `play()` method. The menu can launch any game that follows that contract, while the games remain free to use different interaction styles and manage their own state. WordGame runs in the console; NumberGame and Tablut x Chess use JavaFX.

<figure class="java-project-media java-project-media--menu">
  <img
    src="../../assets/projects/comp2522-term-project/game-menu.png"
    alt="Console menu offering Word Game, Number Game, Tablut x Chess, or quit."
    loading="lazy"
  />
  <figcaption>One console menu launches three games with very different play styles.</figcaption>
</figure>

I liked the way object-oriented design let me give related data and behavior a home of their own. `Country` and `Score` model parts of the geography game, while an abstract `Piece` class provides shared state for Tablut's `Pawn` and `King`. The project also gave me practice with validation, inheritance, polymorphism, and an abstract base class for the number game's random-number behavior.

## WordGame

### Three question styles

WordGame is a console geography quiz using the instructor-provided country files. It loads countries, capitals, and three facts per country into `Country` objects and a lookup map. Each ten-question session mixes three question types: identify a country from its capital, identify a capital from its country, or identify a country from a fact. Players have up to two guesses per question.

<figure class="java-project-media">
  <img
    src="../../assets/projects/comp2522-term-project/wordgame-questions.png"
    alt="WordGame terminal output showing country, capital, and fact questions with a second guess after an incorrect answer."
    loading="lazy"
  />
  <figcaption>Three question styles share a short, text-first round.</figcaption>
</figure>

### Session scoring

The scoring system distinguishes first-try answers, second-try answers, and questions missed twice. `Score` calculates points and average points per game, reads and appends records in `score.txt`, and compares a new session with the saved high scores.

<figure class="java-project-media">
  <img
    src="../../assets/projects/comp2522-term-project/wordgame-score.png"
    alt="WordGame end-of-session summary with first- and second-try totals and a new high-score message."
    loading="lazy"
  />
  <figcaption>The session summary reports answer totals and whether the saved high score changed.</figcaption>
</figure>

## NumberGame

### Place each number

NumberGame is a JavaFX puzzle played on a four-by-five grid. It generates 20 distinct numbers between 1 and 1,000 and reveals them one by one. The player commits each number to an empty cell, trying to keep the placed values in ascending order.

<figure class="java-project-media">
  <img
    src="../../assets/projects/comp2522-term-project/numbergame-board.png"
    alt="NumberGame's four-by-five grid partway through a round, with placed values and the next number shown above it."
    loading="lazy"
  />
  <figcaption>Each number has to fit an empty cell without breaking the board's ascending order.</figcaption>
</figure>

### Check for a possible move

The game uses arrays for the generated sequence, placed values, and grid buttons. After a placement, it checks the populated cells for descending values. It also tries the next number in each remaining empty cell; if none would preserve the ordering, the game can report a loss immediately.

<figure class="java-project-media">
  <img
    src="../../assets/projects/comp2522-term-project/numbergame-loss.png"
    alt="NumberGame loss dialog explaining that the next number cannot be placed, with options to play again or quit."
    loading="lazy"
  />
  <figcaption>A round can end early when no empty cell can accept the next number.</figcaption>
</figure>

### Finish or retry

A completed board wins, and a retry flow tracks games played, games lost, and successful placements.

## Tablut x Chess

Tablut x Chess is the most personal part of the project. Defenders try to move their king to one of the marked escape squares, while attackers try to capture it. The board uses a 9-by-9 layout, a central starting position, and a restricted center tile.

### One shared movement pattern

My main twist is that ordinary pieces share a randomly selected chess movement pattern for each round: knight, bishop, rook, or queen. I wanted the changing rule to create variety without randomly giving one side a different movement advantage. The defender starts with fewer pieces, so I designed the preview to give that side more planning time: the upcoming shared pattern is visible two player moves before the attacker uses it, while the attacker sees it one move before. Queen movement is less common because I considered it stronger; the probabilities were experimental and I did not tune them extensively. The king always moves one square in any direction.

<figure class="java-project-media">
  <img
    src="../../assets/projects/comp2522-term-project/tablut-board.png"
    alt="Tablut x Chess starting board with the current movement pattern set to bishop and the next pattern set to rook."
    loading="lazy"
  />
  <figcaption>Both sides see the shared movement pattern change as the round progresses.</figcaption>
</figure>

### Connecting the board to JavaFX

I kept the board's logical pieces in a `Piece[][]` and its JavaFX controls in a matching `Button[][]`. A click selects a piece, highlights legal destinations, then updates the piece state and the two affected buttons. Getting a generated grid to behave as a real board was one of my bigger challenges: early on, clicks could behave as if every button referred to the last square created. In the checked-in version, each button's handler is wired to that cell's own `Position`, so clicks map to the intended coordinates.

<figure class="java-project-media">
  <img
    src="../../assets/projects/comp2522-term-project/tablut-legal-moves.png"
    alt="Tablut x Chess board with legal destinations highlighted for the selected piece."
    loading="lazy"
  />
  <figcaption>Selecting a piece highlights destinations allowed by the current movement pattern.</figcaption>
</figure>

### Reusing directional scans

For sliding moves, I reused one directional scan. Rook movement calls it in the four cardinal directions; bishop movement calls it diagonally; queen movement combines both. The scan advances until it reaches the board edge, a restricted square, or a piece. An opposing piece can be selected as a destination, but the scan stops there; a friendly piece blocks the path. That let the queen's move generation reuse the same logic instead of introducing another separate path.

```java
while (row >= FIRST_ROW && row <= LAST_ROW &&
       col >= FIRST_COL && col <= LAST_COL)
{
    final boolean isRestricted =
            BOARD[row][col].getStyleClass().contains(RESTRICTED);

    if (PIECES[row][col] != null || isRestricted)
    {
        if (!isRestricted && PIECES[row][col].getOwner() != currentMove)
        {
            BOARD[row][col].getStyleClass().add(VAL_MOVE);
        }
        break;
    }

    BOARD[row][col].getStyleClass().add(VAL_MOVE);
    row += rowDelta;
    col += colDelta;
}
```

### Match results and state

The movement patterns and board logic sit alongside JavaFX event handling in `TablutSpinoff`, while the `Piece` hierarchy, nested `Position` type, and separate statistics helper organize important parts of the model. A `King` singleton represents the game's one king and gave me practice with a pattern covered in class. The game also includes menus and instructions, piece images, end-game alerts, and saved win totals for both sides.

<figure class="java-project-media">
  <img
    src="../../assets/projects/comp2522-term-project/tablut-match-result.png"
    alt="Tablut x Chess end-of-round dialog showing that the defenders won and displaying saved win totals."
    loading="lazy"
  />
  <figcaption>The end-of-round alert reports the winner and running totals for both sides.</figcaption>
</figure>

## What I learned

This was one of my first major experiences putting Java OOP into practice across a substantial project. I especially liked defining objects with their own state and behavior, and using an interface to say what a playable game must provide. `Playable` kept the launcher simple without making the three games share an artificial internal design.

Tablut x Chess also pushed me to connect object-oriented game state with a visual JavaFX grid. Generating the board, associating each button with its own coordinates, and keeping the logical pieces and visible controls aligned gave me practical experience with event-driven UI code as well as game rules. The project let me apply the course's OOP concepts in a game that came from my own interests and design idea.
