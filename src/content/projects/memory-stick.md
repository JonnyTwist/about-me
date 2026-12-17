---
title: Memory Stick
description: A StormHacks prototype for capturing small moments of happiness as digital sticky notes and revisiting them later.
repository: https://github.com/metalmind/Barley-Tea
featured: false
draft: false
technologies:
  - React
  - TypeScript
  - Supabase
  - PostgreSQL
  - Tailwind CSS
introMedia:
  type: gif
  src: assets/projects/memory-stick/memory-stick.gif
  alt: Animated preview of the Memory Stick interface, beginning with the sign-in screen.
  caption: A looping preview of the Memory Stick prototype.
thumbnail:
  src: assets/projects/memory-stick/memory-note.jpg
  alt: Memory Stick's home screen, with a prompt to write down what made you happy today.
---

## Overview

Memory Stick started with a simple question: how do you hold on to the small things that made a day better? In a team of four, I built this prototype during the 24-hour StormHacks 2025 hackathon. It lets people write a happy moment on a virtual sticky note and look back at saved notes later.

The interface gives those entries a calm, scrapbook-like feel, with home, week, and calendar views. The goal was to make reflection feel light and approachable rather than like filling out another form.

## How it works

The team built the front end with React, TypeScript, and Tailwind, and connected it to Supabase for sign-in and data storage. The app used POST and GET requests to save notes and retrieve them for the viewing pages. Users could return to earlier entries through the week and calendar views.

## Screens from the prototype

<div class="memory-stick-gallery">
  <figure>
    <img
      src="../../assets/projects/memory-stick/memory-note.jpg"
      alt="Memory Stick home screen prompting the user to write what made them happy today."
      loading="lazy"
    />
    <figcaption>The home view invites a person to capture a moment from their day.</figcaption>
  </figure>
  <figure>
    <img
      src="../../assets/projects/memory-stick/week-view.jpg"
      alt="Memory Stick week view showing a saved note titled Stormhacks 2025."
      loading="lazy"
    />
    <figcaption>A saved note appears in the week view for later reflection.</figcaption>
  </figure>
  <figure>
    <img
      src="../../assets/projects/memory-stick/sign-in-screen.jpg"
      alt="Memory Stick sign-in screen with email and password fields and social sign-in options."
      loading="lazy"
    />
    <figcaption>The sign-in screen, shown as a still from the supplied interface recording.</figcaption>
  </figure>
</div>

## My contributions

I focused on getting the interface connected to its backend and making the saved notes usable after sign-in.

- **Authentication and integration:** Connected the React interface to Supabase authentication and got sign-in working.
- **Saved-note views:** Built pages for viewing notes that had already been recorded.
- **Frontend components:** Implemented core interface components as part of the team build.
- **Compatibility debugging:** Tracked down and fixed version-related bugs between the technologies we were integrating.

The team built the full-stack prototype together, including the note-writing flow, backend data access, and visual design.

## Challenges and learning

For most of the team, connecting a backend service to a front end was new work. Getting authentication and database access in place required learning how the pieces fit together while the 24-hour hackathon clock was running.

We also worked through TypeScript and JavaScript details while implementing interface behavior such as the time-of-day dial. On my side, mismatched technology versions caused integration bugs that I investigated and fixed.

The project reinforced how quickly a hackathon idea can grow beyond its available time. The team considered AI suggestions based on a person's entries, sharing moments with friends, image uploads, and a highlight reel, but these remained future ideas rather than implemented features.

<!-- TODO: Confirm whether Memory Stick was ever hosted and whether the Supabase database is still available. The research notes are uncertain; keep the repository as the only project link until this is confirmed. -->
