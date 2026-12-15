---
title: Shelf Sentinel
description: An agentic video-based retail incident investigation prototype that combines computer vision and AI to organize potentially suspicious interactions into cases for human review.
featured: true
draft: false
technologies:
  - Python
  - OpenCV
  - YOLO11n-Pose
  - ByteTrack
  - LangGraph
  - SQLite
  - Streamlit
  - Gemini API
introMedia:
  type: video
  src: assets/projects/shelf-sentinel/full_project_info_and_demo.mp4
  poster: assets/projects/shelf-sentinel/thumbnail3.png
  alt: Three-minute project presentation and demonstration of Shelf Sentinel.
  caption: An overview of the project, its workflow, and a demonstration of the prototype.
thumbnail:
  src: assets/projects/shelf-sentinel/thumbnail3.png
  alt: ShelfSentinel live video analysis interface showing a tracked person and retail zones.
---

## Overview

ShelfSentinel is a team-built prototype exploring how AI can help small retailers investigate potentially suspicious activity in security footage.

A customer reaching for a shelf is not inherently suspicious. They might be comparing products, picking something up, or returning an item. The challenge is understanding what happens across an interaction rather than judging a single movement.

Our approach combines computer vision with an AI investigation workflow. It identifies relevant interactions, selects portions of the footage for closer inspection, and organizes the resulting findings into a case that a person can review.

The goal is to assist human investigation, not automatically determine whether someone has stolen something.

[View the team repository on GitHub](https://github.com/aasmy/shelfsentinel).

## How it works

The system processes video through several stages:

<figure class="project-inline-media project-inline-media--workflow">
  <img
    src="../../assets/projects/shelf-sentinel/agent_shelf_sentinel.png"
    alt="Shelf Sentinel workflow: video is processed by YOLO11n-Pose and ByteTrack, converted into zone events, and either skips model review or proceeds through selected frames, Gemini, a guardrail, and case review."
    loading="lazy"
  />
  <figcaption>From video to a human-reviewable case. Ordinary visits can bypass the model-analysis branch.</figcaption>
</figure>

### 1. Person detection and tracking

YOLO11n-Pose detects people and estimates body keypoints, while ByteTrack associates detections across frames. This provides the system with approximate person locations and movement over time.

<figure class="project-pose-figure">
  <svg viewBox="0 0 180 240" role="img" aria-labelledby="pose-figure-title">
    <title id="pose-figure-title">Illustrative human pose keypoints</title>
    <g class="pose-bones">
      <line x1="90" y1="48" x2="61" y2="63" />
      <line x1="90" y1="48" x2="119" y2="63" />
      <line x1="61" y1="63" x2="42" y2="96" />
      <line x1="42" y1="96" x2="34" y2="128" />
      <line x1="119" y1="63" x2="138" y2="96" />
      <line x1="138" y1="96" x2="146" y2="128" />
      <line x1="61" y1="63" x2="70" y2="130" />
      <line x1="119" y1="63" x2="110" y2="130" />
      <line x1="70" y1="130" x2="64" y2="177" />
      <line x1="64" y1="177" x2="56" y2="218" />
      <line x1="110" y1="130" x2="116" y2="177" />
      <line x1="116" y1="177" x2="124" y2="218" />
      <line x1="70" y1="130" x2="110" y2="130" />
    </g>
    <g class="pose-joints">
      <circle cx="90" cy="27" r="15" />
      <circle cx="90" cy="48" r="4" />
      <circle cx="61" cy="63" r="4" />
      <circle cx="119" cy="63" r="4" />
      <circle cx="42" cy="96" r="4" />
      <circle cx="138" cy="96" r="4" />
      <circle cx="34" cy="128" r="4" />
      <circle cx="146" cy="128" r="4" />
      <circle cx="70" cy="130" r="4" />
      <circle cx="110" cy="130" r="4" />
      <circle cx="64" cy="177" r="4" />
      <circle cx="116" cy="177" r="4" />
      <circle cx="56" cy="218" r="4" />
      <circle cx="124" cy="218" r="4" />
    </g>
  </svg>
  <figcaption>A simplified illustration of the body keypoints estimated by the pose model.</figcaption>
</figure>

### 2. Zone and event detection

Defined shelf, counter, and exit zones provide context for interpreting movement. The system uses pose information and event logic to identify interactions such as reaching toward a shelf and leaving it.

### 3. Selective video analysis

One of our design constraints was to use free-tier LLM services. This meant we needed to be careful about API usage and avoid sending entire video recordings for analysis.

Instead, the system uses detected events to identify relevant portions of a recording. The investigation workflow selects frames around those interactions and sends only the necessary visual evidence for further analysis. Ordinary shopping sequences can bypass additional model analysis, helping reduce unnecessary API calls.

### 4. AI-assisted investigation

A LangGraph workflow coordinates the investigation and sends selected, face-blurred frames to a Gemini vision model. The model is asked to return structured observations tied to specific frames.

<figure class="project-inline-media project-inline-media--privacy">
  <img
    src="../../assets/projects/shelf-sentinel/face_blurring.png"
    alt="Four camera views shown before and after face blurring: the unblurred views are on the left and the blurred views are on the right."
    loading="lazy"
  />
  <figcaption>Before and after face blurring, with front, side, and rear views. The left column shows original frames; the right shows the blurred result.</figcaption>
</figure>

### 5. Evidence review

A guardrail checks the returned claims, including their supported claim types and frame references. The accepted findings are assembled into an investigation case with timestamps, a summary, and a review status.

The resulting cases can be stored in SQLite and presented through a Streamlit dashboard for human review.

<figure class="project-evidence-flow" aria-label="Evidence review flow">
  <ol>
    <li><strong>Check</strong><span>Claim type and frame reference</span></li>
    <li><strong>Assemble</strong><span>Timestamp, summary, review status</span></li>
    <li><strong>Review</strong><span>A person examines the case</span></li>
  </ol>
  <figcaption>Accepted observations become a case for human review.</figcaption>
</figure>

## My contributions

My work focused on the event-detection logic and the supporting application features that connect video analysis to the investigation workflow.

- **Event detection:** Implemented shelf, counter, and exit event-generation logic to give the investigation workflow more context about a person's interactions.
- **Zone configuration:** Worked on the tooling for drawing and saving camera-specific zones, allowing the system to be configured for different mock-store layouts.
- **Testing and debugging:** Tested video-processing and event-detection behavior, investigated edge cases, and contributed fixes to improve reliability.
- **Database integration:** Worked on integrating SQLite to persist investigation cases and their associated information.
- **Dashboard development:** Contributed to the initial Streamlit dashboard and its frontend interface for displaying and reviewing investigation cases.
- **Documentation and coordination:** Helped document the application and coordinate development and integration work across the team.

The project was developed collaboratively, with the team sharing responsibility for integrating and testing the overall system.

## Engineering challenges

### Interpreting movement is harder than detecting it.

Pose estimation can identify approximate body positions, but it cannot reliably determine what someone is doing. For example, a hand resting near a pocket can resemble a concealment gesture. We refined the event-selection logic and investigation instructions to reduce reliance on ambiguous movement cues.

### Tracking is not always continuous

Occlusion, camera positioning, and changes in visibility can cause tracking IDs to break or become unreliable. This makes it difficult to associate events across an entire interaction.

### LLM output needs constraints.

A vision model can confidently describe something that is not actually visible. We introduced structured responses and a guardrail that checks claim types and frame references. These checks improve traceability, but they do not guarantee that a claim is correct.

### External model availability affects the workflow.

Rate limits, service errors, and API quotas can interrupt investigations. We had to account for these constraints when selecting frames and limiting model calls.

## Results and limitations

ShelfSentinel demonstrates an end-to-end prototype connecting live video capture, computer vision, event detection, background investigation, and human-readable case review.

We tested the complete workflow using a laptop webcam in a mock-store environment. We staged scenarios involving both ordinary shopping behavior and simulated theft, then ran them through the application. The system captured the video, processed the recording in the background, performed its investigation, and displayed the resulting case in the Streamlit dashboard.

This allowed us to test more than individual components. We could observe how the different parts of the application worked together, from recording an interaction to reviewing its generated findings.

The testing was conducted in a controlled mock-store environment with a limited number of participants and camera configurations. Although the footage was real webcam video, the scenarios were staged rather than recorded in an operating retail store. The results do not establish real-world theft-detection accuracy or suitability for deployment in an actual retail environment.

## What I learned

This project reinforced that building an AI-powered application involves much more than connecting a model to an API. The surrounding system, including data collection, event selection, tracking, validation, failure handling, and human review, has a major influence on whether the output is useful.

It also demonstrated the importance of treating AI-generated observations as evidence to investigate, rather than facts to accept automatically.

