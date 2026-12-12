---
title: Shelf Sentinel
description: An agentic incident investigator for small retail stores. Using YOLO detection plus a LangGraph case agent we turn suspicious visits into an evidence-backed case summary for human review.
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
  caption: Project introduction, system demonstration, challenges, and next steps.
thumbnail:
  src: assets/projects/shelf-sentinel/thumbnail3.png
  alt: Shelf Sentinel live view with a tracked person, marked store zones, and a latest-case panel.
---

## The project

Shelf Sentinel is a team-built prototype for helping small-store operators review potentially suspicious shelf interactions. A shelf reach on its own is ambiguous: someone may pick up an item, compare it, return it, or take it toward checkout. The system looks at a visit as a sequence and prepares a timestamped case for a person to review. It is a review aid, not an automated theft finding.

[View the team repository on GitHub](https://github.com/aasmy/shelfsentinel). TODO: confirm this is the intended public repository and matches the project version described here.

## How the workflow fits together

The video pipeline uses local YOLO11n-Pose detection and ByteTrack tracking to follow people and estimate body keypoints. Shelf, counter, and exit zones provide context. The event logic records shelf reaches and departures, a hand-to-body cue, counter visits, and exits. The zones can be drawn for a camera layout; the report also describes model-suggested zone placement.

An ordinary visit can bypass model analysis. When a sequence needs closer review, a LangGraph workflow selects short windows around relevant events. Selected frames are face-blurred before being sent to a vision-language model. The workflow requests structured action claims tied to supplied frames, then checks that claims and citations meet its guardrails. Accepted evidence is assembled into a case with a level and timestamps. A Streamlit dashboard lets a person inspect the case and decide what to do with it.

## My contributions

The project notes attribute these areas to my work: shelf, counter, and exit event generation; drawing and saving zones; an aspect-ratio bug fix; database setup; initial dashboard design; and extensive testing, bug reporting, and fixes. The report describes the event, storage, and dashboard behavior as part of the team system. The exact boundaries of my implementation and which fixes I personally made still need confirmation in the draft TODOs below.

## Engineering challenges and lessons

One reported failure case was a resting arm near a pocket being interpreted as concealment. The team changed the cue to consider only the reaching hand and adjusted the prompt. This illustrates why a pose heuristic is useful for selecting footage to inspect but cannot establish that an item was hidden; the report says a concealment claim must be supported by visual evidence.

The report also describes quota or overload issues, tracking IDs changing after occlusion, and the effects of camera angle and zone placement. These observations informed the team's discussion of clearer evidence summaries, quota-aware scheduling, and broader evaluation. They are limitations and next steps, not evidence that the prototype is ready for unattended use.

## Evaluation and limitations

The poster reports 22 of 22 scripted scenarios passing with a fake model, while the report describes synthetic scenario tests and gives a repository snapshot count of 121 test functions. For exploratory webcam use, the report records 17 visits across two sessions and 36 model calls; 10 visits were inconclusive because of quota or overload, and one was inconclusive because of visibility. These are small, exploratory results, not a real-store accuracy or performance benchmark.

The team's stated limitations include a single camera in a mock store, a small staged scenario set tested by the three team members, sensitivity to camera angle and occlusion, and dependency on model-provider availability. Face blurring and behavior-focused prompts address some privacy and bias concerns, but the report does not claim they establish fairness or deployment readiness.

## Draft TODOs to resolve

- Confirm the exact individual contribution scope, especially database setup, initial dashboard design, and which bug fixes were mine.
- Reconcile the poster's 117 total tests, its 22/22 scripted scenarios, and the report's 121 test functions. Confirm which repository snapshot and test definition each count refers to.
- Reconcile Gemini 3.6 Flash on the poster with the report's account of Gemini 3.6/3.8 use and the repository default. Confirm whether to name a model version.
- Confirm whether the report's 17-visit, 36-call webcam results are appropriate to publish as team-reported exploratory findings.
