# ULTRA COMPREHENSIVE NOTEBOOKLM REPLICATION SPECIFICATION
### Complete Technical & Product Build Brief — 2026 Feature Parity

> **Purpose:** This document is an exhaustive, unambiguous specification to hand to an AI coding agent or development team. It covers every feature, every UI state, every interaction, every edge case, every database field, every API contract, every error condition, every animation, every accessibility requirement, and every infrastructure component needed to replicate Google NotebookLM at full 2026 feature parity — while preserving all existing app features without exception.

---

## PART 0 — MANDATORY PRE-BUILD PROTOCOL

### 0.1 — Full Codebase Audit (Do This Before Writing One Line)

Before any development begins, conduct a complete audit of the existing application and produce the following documented outputs:

- **Route map**: Every URL route and what component/page it renders
- **Component tree**: Every UI component, its props, its state, its children
- **Data models**: Every existing table/collection, every field, every index, every relationship
- **API surface**: Every existing API endpoint — method, path, request shape, response shape, auth requirements
- **Auth system**: How authentication and session management works, where user identity flows
- **Billing/subscription system**: How tiers, plans, and feature gating currently work (if any)
- **Storage layer**: Where files are currently stored, how uploads work, how URLs are generated
- **Background jobs**: What async jobs exist, what queue/worker system powers them
- **Third-party integrations**: Every external API, SDK, or service currently in use with its credentials location
- **Environment variables**: A complete `.env.example` of all current variables
- **Test suite**: What tests exist, what they cover, what testing framework is used
- **Build and deploy pipeline**: How the app is built, tested, and deployed

Produce a written **Conflict Resolution Plan** that for every area of potential conflict between the new NotebookLM features and the existing app, specifies exactly how both will coexist. The resolution must always be: keep both. No existing feature may be removed, hidden, or degraded.

### 0.2 — Infrastructure Gap Analysis

Audit the current stack against every piece of infrastructure listed in Part 11. For each missing component:
- Identify the gap clearly
- Propose a specific vendor/tool with reasoning
- Estimate setup complexity (low/medium/high)
- Document all new environment variables required
- Flag any dependencies this introduces

### 0.3 — Feature-by-Feature Build Plan

Before coding any feature, for each feature in this spec, produce:
- **Expected behavior**: Exact description of what the feature does
- **API call(s) required**: Which LLM/API this invokes and with what parameters
- **DB schema changes required**: New tables, new columns, new indexes
- **UI components required**: New components and modifications to existing ones
- **Error states to handle**: Every way this feature can fail
- **Tier gating**: Which tier enables or restricts this feature

---

## PART 1 — NOTEBOOK DASHBOARD (HOME SCREEN)

### 1.1 — Page Layout & Structure

The home screen is the Notebook Dashboard. It is the default landing page after login. It must never replace or obscure any existing app navigation.

**Layout architecture:**
- Top navigation bar: App logo (left), global search bar (center, full-width expandable), user avatar menu (right), notifications bell icon (right), settings gear icon (right)
- Below nav: Page header with "My Notebooks" title and a "New Notebook" primary CTA button (right-aligned)
- Below header: Filter bar with sort dropdown, view toggle (grid/list), and filter chips
- Main content: Notebook cards in the selected view (grid default)
- Footer: Tier usage summary showing notebook count used vs. limit, with an upgrade CTA if near/at limit

### 1.2 — Notebook Cards (Grid View)

Each notebook renders as a card with the following elements, all of which must be present:
- **Thumbnail**: Auto-generated visual preview based on notebook content type (document icon for text-heavy, chart icon for data-heavy, mixed icon for multimedia). Thumbnails cache after first generation.
- **Title**: Bold, truncated to 2 lines with `...` overflow. Editable inline on double-click — clicking anywhere else or pressing Enter saves, pressing Escape cancels.
- **Source count badge**: "X sources" shown as a small pill in the bottom-left of the thumbnail
- **Last modified timestamp**: Relative time ("2 hours ago", "Yesterday", "3 days ago") that switches to absolute date after 7 days. Hovering shows full ISO timestamp in a tooltip.
- **Shared indicator**: If the notebook is shared, a small people icon appears in the top-right corner of the card
- **Pinned indicator**: A pin icon overlays the top-left corner if the notebook is pinned
- **Goal badge**: If a notebook goal is set, a small colored chip shows the goal type (e.g., "Exam Prep", "Research", "Work Project")
- **Overflow menu** (three-dot icon, appears on hover): Open, Rename, Duplicate, Share, Archive, Pin/Unpin, Delete
- **Hover state**: Card lifts with a subtle box-shadow transition (150ms ease). Overflow menu becomes visible.
- **Active/open state**: Card border highlights in the app's primary color when the notebook is currently open in another tab

### 1.3 — Notebook Cards (List View)

In list view, each notebook renders as a full-width row with:
- File type icon (leftmost)
- Title (bold, truncated at 60 characters)
- Source count
- Goal tag
- Last modified date
- Shared indicator icon
- Pinned indicator icon
- Overflow menu (three-dot, always visible in list view, not hover-gated)

### 1.4 — Dashboard Filtering & Sorting

**Sort options (dropdown):**
- Last modified (default, descending)
- Last modified (ascending)
- Date created (descending)
- Date created (ascending)
- Alphabetical (A–Z)
- Alphabetical (Z–A)
- Most sources
- Most active (by chat query volume)

**Filter chips (multi-select, combineable):**
- All (default)
- Owned by me
- Shared with me
- Pinned
- Archived
- Has audio overview
- Has video overview
- Goal: Exam Prep / Research / Work / Personal (one chip per goal type)

Filters and sort persist in the URL as query parameters so the user's preferred view survives a page refresh.

### 1.5 — Global Search

The global search bar in the top nav searches across:
- Notebook titles
- Notebook source titles
- Note content within notebooks
- Chat message content (if search history indexing is enabled)

Search results render in a dropdown panel below the search bar with sections: "Notebooks", "Sources", "Notes". Each result shows the notebook name it belongs to. Clicking navigates directly to that notebook or highlights that source.

Search is debounced at 300ms. Results appear within 500ms of query. Minimum query length: 2 characters.

### 1.6 — New Notebook Flow

Clicking "New Notebook" opens a modal with the following steps:

**Step 1 — Name & Goal (optional):**
- Notebook title field (auto-focused). If left blank, title auto-generates after sources are added.
- Goal selector: dropdown with preset goals — "Exam Prep", "Research Project", "Work / Professional", "Content Creation", "Personal Knowledge", "Other (describe)"
- If "Other" is selected, a text input appears for a custom goal description (max 200 chars)
- "Skip and add sources" secondary CTA
- "Next" primary CTA

**Step 2 — Add Sources (can be skipped):**
- Upload area (drag-and-drop or file picker)
- URL input field with "Add" button
- YouTube URL input with "Add" button
- Google Drive picker (if Google auth integration exists)
- "Paste text" option
- "Skip for now" secondary CTA
- "Create Notebook" primary CTA

After creation, the user is immediately navigated to the notebook view.

### 1.7 — Notebook Management Operations

**Rename:** Inline editing from the card, or via the overflow menu. Shows an input field pre-populated with current title. Saves on Enter or blur. Cancels on Escape. Shows validation error if title is empty or exceeds 150 characters.

**Duplicate:** Creates an exact copy of the notebook including all sources, notes, and studio outputs. Does NOT copy chat history. New notebook title is "[Original Name] (copy)". Duplicate appears at the top of the dashboard. A toast notification confirms: "Notebook duplicated: [Name]."

**Archive:** Moves the notebook to an "Archived" state. Archived notebooks are hidden from the default view but visible when the "Archived" filter is active. Archiving does not delete data. A confirmation toast appears: "Notebook archived. Undo."

**Delete:** Shows a destructive confirmation modal: "Delete [Notebook Name]? This permanently deletes all sources, notes, chats, and outputs. This cannot be undone." Two buttons: "Cancel" (default focus) and "Delete" (red, requires confirmation). After deletion, a toast appears and the card disappears with a fade-out animation.

**Pin/Unpin:** Immediately moves the notebook to/from the pinned section at the top of the dashboard. Pinned notebooks are separated by a divider with a "Pinned" label. Maximum 10 pinned notebooks per user.

**Bulk Operations:** Clicking a checkbox in the top-left of any card (visible on hover in grid, always visible in list view) enters multi-select mode. A bulk action bar appears at the bottom of the screen showing the count of selected notebooks and buttons for: Archive, Delete, Export. Escape key or clicking elsewhere exits multi-select mode.

### 1.8 — Tier Limit Enforcement on Dashboard

**Free tier: 100 notebooks**
When a user reaches 90 notebooks (90% of limit), a soft warning banner appears at the top of the dashboard: "You've used 90 of 100 notebooks. Upgrade for more." When at 100, clicking "New Notebook" shows a hard limit modal explaining the limit and presenting an upgrade CTA. The modal must not dismiss without an explicit user action.

**Usage meter:** A persistent subtle meter bar at the bottom of the dashboard shows "X/100 notebooks used" with a progress fill. Changes color: green (0–70%), yellow (70–90%), red (90–100%).

---

## PART 2 — NOTEBOOK VIEW — GLOBAL LAYOUT

### 2.1 — Three-Panel Architecture

Every open notebook renders in a three-panel layout:

```
┌─────────────────────────────────────────────────────────────────┐
│ [Nav Bar: Back to Dashboard | Notebook Title | Share | Settings]│
├─────────────────┬──────────────────────────┬────────────────────┤
│                 │                          │                    │
│  SOURCES PANEL  │      CHAT PANEL          │  STUDIO PANEL      │
│   (Left)        │      (Center)            │  (Right)           │
│   ~280px        │      flex: 1             │  ~320px            │
│                 │                          │                    │
│                 │                          │                    │
│                 │                          │                    │
└─────────────────┴──────────────────────────┴────────────────────┘
```

**Panel behavior:**
- Each panel has an independent collapse/expand toggle (chevron arrow button on its inner edge)
- Each panel is resizable by dragging its border edge (minimum width: 220px, maximum: 600px)
- Panel widths persist per-user per-notebook in localStorage and database
- When one panel is collapsed, the remaining panels proportionally expand to fill the space
- All three panels collapsed simultaneously is not allowed — chat panel is always visible as the minimum

**Notebook header bar (above panels):**
- Back arrow → returns to Dashboard
- Notebook title (editable inline, same behavior as dashboard rename)
- Notebook goal chip (if set, clickable to edit)
- "Share" button (opens share modal)
- Configure chat button (gear icon, opens per-notebook settings sidebar)
- Notification dot on the Studio panel button when a background generation job completes

**Keyboard shortcuts (must implement all):**

| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + /` | Focus chat input |
| `Cmd/Ctrl + K` | Open global search |
| `Cmd/Ctrl + Shift + S` | Toggle sources panel |
| `Cmd/Ctrl + Shift + T` | Toggle studio panel |
| `Cmd/Ctrl + Enter` | Submit chat message |
| `Cmd/Ctrl + N` | New note in Studio |
| `Escape` | Close any open modal or overlay |
| `Cmd/Ctrl + Z` | Undo last note edit |
| `Cmd/Ctrl + Shift + Z` | Redo last note edit |

### 2.2 — Configure Chat (Per-Notebook Settings)

Clicking the gear icon opens a settings sidebar that slides in from the right, overlaying the Studio panel. It does NOT navigate away from the notebook.

**Settings available in this panel:**

**Persona / Role (Custom Instructions):**
- A large textarea with a 10,000 character limit and a live character counter
- Placeholder text: "Describe how you want the AI to behave. Example: 'You are a senior legal analyst. Always cite specific clauses. Never speculate beyond the sources provided.'"
- Below the textarea: preset role buttons that populate the textarea with a template — Analyst, Tutor, Legal Reviewer, Creative Writer, Devil's Advocate, Executive Summary Writer, Technical Explainer, Socratic Teacher
- Selecting a preset shows a confirmation: "This will replace your current instructions. Continue?" with Yes/Cancel buttons

**Tone:**
- Segmented control or radio group: Formal | Balanced | Casual | Custom
- If Custom is selected, a text input appears: "Describe the tone..."

**Response Length:**
- Segmented control: Brief (1–2 sentences) | Balanced | Detailed | Auto

**Output Language:**
- Searchable dropdown with 35+ languages. Default: Auto-detect from user's browser locale.
- Changing language shows a confirmation: "This will change the language for all Studio outputs and chat responses. Continue?"
- Language options must include at minimum: English, Spanish, French, German, Italian, Portuguese, Japanese, Korean, Chinese (Simplified), Chinese (Traditional), Hindi, Arabic, Russian, Dutch, Swedish, Norwegian, Danish, Finnish, Polish, Turkish, Thai, Vietnamese, Indonesian, Malay, Hebrew, Greek, Czech, Hungarian, Romanian, Ukrainian

**Notebook Goal (editable here too):**
- Same goal selector as the new notebook creation flow

**Save / Cancel buttons** at the bottom. Changes only apply on Save. A toast confirms: "Notebook settings saved."

---

## PART 3 — SOURCES PANEL (LEFT PANEL)

### 3.1 — Panel Header

- Panel title: "Sources"
- Source count badge showing total active sources vs. total sources (e.g., "12/50 active")
- "Add source" button — opens the source addition menu (dropdown or modal)
- "Discover sources" button — triggers the Source Discovery flow
- Search bar (collapsible by default, expands on click) — filters the source list in real-time by title; minimum query length 1 character; highlights matching text in source titles

### 3.2 — Source Addition Menu

Clicking "Add source" opens a menu/modal with the following options, each as a distinct section or tab:

**Upload Files:**
- Drag-and-drop zone with clear label: "Drop files here or click to browse"
- Accepted file types badge showing: PDF, DOCX, EPUB, TXT, MD, CSV, XLSX, MP3, MP4, WAV, JPG, PNG, GIF, WebP
- Multi-file selection enabled
- File size limit: displayed prominently (e.g., "Max 50MB per file")
- Progress bar per file during upload
- Validation errors inline per file (wrong format, too large, etc.)

**Google Drive:**
- "Connect Google Drive" button (OAuth flow if not connected)
- Once connected: a Google Drive file picker embedded in the modal
- Supports selecting: Google Docs, Google Sheets, Google Slides, uploaded PDFs
- Multiple files selectable at once

**URL / Website:**
- Text input: "Paste a URL..."
- "Add" button
- Validation: checks if URL is reachable before adding (with a loading spinner on the button)
- Error state: "Could not access this URL. Check that it's public and try again."
- Note: Shows estimated word count after URL is resolved

**YouTube:**
- Text input: "Paste a YouTube URL..."
- "Add" button
- Validation: checks that the URL is a valid YouTube video and that a transcript is available
- Error state: "No transcript available for this video."
- Shows video thumbnail + title preview after URL is resolved

**Paste Text:**
- Textarea: "Paste or type your text here..."
- Word count live counter
- A title field: "Name this source (optional)" — auto-generates from first line if blank
- "Add" button

**Camera (Mobile only):**
- On mobile web or native app, a camera icon option
- Opens device camera
- User photographs a document
- Preview shown before confirming
- OCR processes the image into an indexed text source

### 3.3 — Source Cards

Each source is rendered as a card in the panel. The card design must follow this specification exactly:

**Card structure (top to bottom, left to right):**
1. **Toggle checkbox** (top-left) — checking/unchecking enables/disables the source from the AI's active context. Disabled sources appear visually muted (50% opacity) with a "disabled" label. Disabled sources remain visible in the panel but are excluded from all AI queries and Studio generation.
2. **File type icon** (leftmost, ~24px) — unique icon per file type:
   - PDF: red document icon
   - DOCX: blue document icon
   - Google Doc: blue G-doc icon
   - Google Slides: yellow slides icon
   - CSV/Excel: green spreadsheet icon
   - EPUB: brown book icon
   - YouTube: red play button icon
   - URL: globe/link icon
   - Audio: waveform icon
   - Image: mountain/image icon
   - Text paste: text/T icon
   - User note promoted to source: pencil/note icon
3. **Source title** — truncated to 2 lines, full title in tooltip on hover
4. **Source metadata row** (small, secondary text): word count | file size | added date
5. **Status badge**: one of:
   - "Processing" (pulsing yellow dot + text)
   - "Ready" (green dot, shown briefly then hidden)
   - "Failed" (red dot + "Retry" link inline)
   - "Disabled" (grey dot + "Disabled" text)
6. **Overflow menu** (three-dot, visible on hover): Rename, Disable/Enable, View source, Convert to note, Remove, View prompt (for Studio-generated sources)

**Card interactions:**
- Single click: Opens the Source Viewer panel (see 3.5)
- Hover: Shows overflow menu, card background lightens slightly
- Drag: Sources can be reordered by dragging. Drag handle appears on hover (left side, 6px gripper lines).

### 3.4 — Source Processing States

Every source goes through the following state machine. Each state must be visually reflected in the source card AND logged to the database:

```
QUEUED → UPLOADING → UPLOADED → PROCESSING → CHUNKING → EMBEDDING → READY
                                                                  ↘ FAILED
```

**QUEUED**: Source added to queue. Card shows "Queued" badge.
**UPLOADING**: File uploading to storage. Card shows upload progress bar (0–100%).
**UPLOADED**: File in storage. Processing begins. Badge changes to "Processing" with pulsing animation.
**PROCESSING**: OCR, transcription, or text extraction running. Progress indicator animates.
**CHUNKING**: Text being split into chunks. Same visual as PROCESSING.
**EMBEDDING**: Chunks being embedded into vector store. Same visual as PROCESSING.
**READY**: All done. Green checkmark briefly appears, then badge disappears. Source card fully opaque.
**FAILED**: Red "Failed" badge. A "Retry" link appears. Hovering "Failed" badge shows error message tooltip (e.g., "File format not supported", "YouTube transcript unavailable", "File too large").

If processing takes longer than 30 seconds, a toast notification appears: "[Source name] is taking longer than usual to process. We'll notify you when it's ready."

When all sources finish processing after a batch upload, a toast notification appears: "X sources ready."

### 3.5 — Source Viewer (Inline Reading Pane)

Clicking a source card opens the Source Viewer. The viewer does not navigate away from the notebook. It opens in one of two modes depending on viewport width:

**Wide viewport (>1400px):** Source viewer opens as a second column in the Chat panel area. Chat takes the top half, Source Viewer the bottom half (resizable split).

**Standard viewport:** Source viewer opens as an overlay panel that slides over the Chat panel. A "Close source viewer" button (×) is visible.

**Source viewer features:**
- Full content rendered for the source type (PDF rendered with pdf.js, Google Docs shown as HTML, YouTube shows transcript with timestamps, audio shows transcript with timestamps + waveform scrubber)
- Full-text search within the current source (Cmd/Ctrl + F equivalent) — highlights all matches, shows match count (e.g., "3 of 12"), arrows to navigate between matches
- Citation highlights: every passage cited in the current chat session is highlighted in yellow with a numbered label (matching the citation number in the chat panel). Clicking a citation number in chat scrolls the viewer to the corresponding passage automatically.
- Passage selection: user can select any text in the viewer and a floating toolbar appears with options: "Ask AI about this", "Add to note", "Copy"
- Zoom controls (for PDFs and image sources)
- Page navigation (for PDFs)
- Timestamp navigation (for audio/video transcripts — clicking a timestamp seeks the audio player if an Audio Overview is playing)
- Download button: downloads the original file
- "Add annotation" button: opens a text input to attach a note to the current page/section (stored per source per user)

### 3.6 — Source Discovery System

Source Discovery is accessible via the "Discover sources" button in the Sources panel header. It operates in two modes:

**Fast Research:**
- A search input appears at the top of the Sources panel
- User types a query: "Find recent research on coral reef bleaching"
- System performs a semantic web search using the notebook's existing sources as context
- Results appear below the search bar as a list of suggested sources — each showing: URL/title, domain, date published, a 1–2 sentence excerpt
- User can preview each suggested source by clicking it (opens in a mini browser pane)
- "Add to notebook" button per result
- "Add all" button to add all results at once
- Results can be re-ranked by relevance or date

**Deep Research (Plus tier and above):**
- A "Deep Research" toggle at the top of the discovery panel switches to agentic mode
- A research brief input: "What do you want to deeply research?" (multi-line textarea, max 2000 chars)
- Optional: "Areas to focus on", "Areas to exclude", "Source quality requirements" (peer-reviewed only, news only, etc.)
- "Start Deep Research" button
- Research runs as a background job. A progress panel shows:
  - "Creating research plan..." → "Searching the web..." → "Evaluating X sources..." → "Synthesizing findings..." → "Building report..."
  - Live counter: "Reviewed 47 sources so far..."
- When complete, a compiled citation-backed research report is added to Sources as a new source document
- All individual web sources referenced in the report are also listed and can be individually added
- The research plan itself is shown in a collapsible section
- User can re-run Deep Research to update findings (new version created, old version preserved)
- Deep Research sessions are logged and accessible in a history panel

### 3.7 — Notes-as-Sources

Any user-created note in the Studio panel can be promoted to a source. The promotion flow:

1. In the Studio Notes section, user clicks the overflow menu on any note
2. "Promote to Source" option
3. Confirmation dialog: "This note will be added to your Sources and used by the AI. Continue?"
4. On confirm, the note appears in the Sources panel with a pencil/note icon
5. The promoted source is processed (embedded) just like any uploaded source
6. The original note remains in the Studio Notes section with a small "Source" chip indicating it's also a source
7. Demoting (removing from Sources) is possible via the source card overflow menu — this removes the embedding but does not delete the original note

---

## PART 4 — CHAT PANEL (CENTER PANEL)

### 4.1 — Chat Layout

**Empty state (no sources, no messages):**
- Centered illustration + heading: "Add sources to get started"
- Subtext: "Upload documents, paste URLs, or add YouTube videos — then ask anything about them."
- Three quick-start suggestion chips: "Summarize my sources", "What are the key themes?", "Generate a study guide"

**Empty state (sources added, no messages):**
- Centered heading: "Ask anything about your sources"
- 4–6 dynamically generated suggested question chips based on the actual source content — these are generated by the LLM after sources are processed
- The chat input is focused and ready

**Chat thread area:**
- Scrollable message thread with reverse chronological order (newest at bottom)
- Smooth auto-scroll to bottom on new message
- "Scroll to latest" floating button appears when user has scrolled up and a new message arrives
- Message grouping: consecutive messages from the same role are visually grouped without repeating the avatar

### 4.2 — Message Anatomy

**User message:**
- Right-aligned bubble or block
- User avatar (initials or profile photo)
- Message text
- Timestamp (shown on hover)
- Edit button (pencil icon, appears on hover): opens the message inline for editing. Editing a message re-sends it and creates a new branch in the conversation. A "version history" indicator shows if the message has been edited (e.g., "Edited • 2 versions").

**AI response message:**
- Left-aligned
- AI avatar (app logo or custom persona avatar)
- Response text (Markdown rendered: bold, italic, headers, bullet lists, code blocks, tables all styled properly)
- **Citation chips**: inline within the text. Format: `[Source Name, ¶3]` as a clickable pill. On click, opens source viewer at that passage. On hover, shows a tooltip with the first 100 characters of the cited passage.
- **Suggested follow-up questions**: 3–5 chips below the response, horizontally scrollable if they overflow. Each is clickable and sends that message immediately. Generated by the LLM based on the response and source content.
- **Action toolbar** (appears below response, always visible):
  - Copy to clipboard
  - Save as note (saves full response to Studio Notes with one click)
  - Thumbs up / Thumbs down (feedback, logged for model improvement without storing personal data)
  - Regenerate (re-runs the query, creates a new response version)
  - Version switcher (if regenerated, shows "1 of 2 ▶" with arrows to navigate versions)
- **Timestamp** (shown on hover)

**Thinking / loading state:**
- Animated typing indicator (three pulsing dots) while the AI is generating
- Below the dots: "Searching your sources..." → "Synthesizing response..." (status text updates in real-time)
- If the response takes >10 seconds: "Taking a bit longer — this is a complex query..."
- Stop generation button (×) is visible while generating

### 4.3 — Chat Input Area

**The input box:**
- Multi-line textarea that auto-expands up to 6 lines, then scrolls
- Placeholder text: "Ask anything about your sources..."
- Character counter appears when >500 characters typed
- `Cmd/Ctrl + Enter` sends the message
- `Enter` adds a new line (no send on plain Enter by default; configurable in settings)
- Shift+Enter always adds a new line
- The input retains its content if the user navigates to the source viewer and returns

**Below or inside the input:**
- **Attach/override options button** (paper clip or `+` icon):
  - "Focus on specific sources" — opens a multi-select of source cards; checked sources are the only ones used for this query, ignoring the rest. Shows as a chip above the input: "Focusing on: [Source A], [Source B]"
  - "Override tone for this message" — quick dropdown: Formal / Casual / Technical / Simple
  - "Override language for this message" — quick language selector
- **Microphone icon**: Voice input — speech-to-text populates the input field in real-time. The button pulses while recording. Tap again to stop and auto-send, or edit before sending.
- **Send button**: Arrow icon. Disabled (greyed out) when input is empty. Active when input has content or voice is recording.

### 4.4 — Per-Message Inline Overrides

Any message can include natural language instructions that override the notebook's default settings for that single response:
- "Explain this like I'm 10 years old"
- "Answer in Spanish"
- "Give me a one-sentence answer only"
- "Be more skeptical about the sources"
- "Use formal academic language"
- "Focus only on [Source Name]"

These are parsed by the LLM from the natural language of the query — no special syntax required.

### 4.5 — Multi-Turn Memory & Context Management

- Full conversation history is sent to the LLM on every message turn (within the 1M token context window limit)
- When the conversation becomes long enough to approach the context window limit, a warning appears: "This conversation is getting long. The AI may lose context of early messages. Consider starting a new conversation or summarizing."
- A "Summarize & Continue" button appears — clicking it creates a summary of the first N messages, replaces them in the context, and continues the conversation
- The user can manually start a new conversation thread within the same notebook via a "New conversation" button (creates a new session, the old one is preserved in history)

### 4.6 — Permanent Chat History

- All conversations are permanently stored in the database per notebook per user
- The chat history is accessible from a "History" panel toggle in the chat panel header
- History panel shows a list of all past conversation sessions, with:
  - First message as the session title (truncated)
  - Date of last activity
  - Message count
  - Delete button per session (with confirmation)
- Clicking a past session loads it into the chat panel (read mode — you can view but not continue; a "Continue this conversation" button creates a new linked session)
- Chat history is searchable via the global search (see 1.5)
- A "Clear all history" button in the History panel requires a double-confirmation (type "DELETE" in a confirmation input)

### 4.7 — Chat Export

- **Export current conversation**: button in the chat panel overflow menu
  - Options: Download as Markdown, Download as PDF, Send to Notes (creates a single note with full conversation), Copy all messages
- **Export single message**: via the message action toolbar
  - Options: Copy, Save as Note, Download as TXT

### 4.8 — Source-Focus Mode

Users can restrict any query to specific sources:
- Click the source-focus button in the input area (described in 4.3)
- A multi-select overlay shows all source cards with checkboxes
- Selected sources are highlighted
- A chip appears above the input: "Only using: [Source A], [Source B] ×"
- The × on the chip removes the restriction
- Source-focus persists across multiple messages until cleared
- This overrides the global source toggle (even disabled sources can be force-included via source-focus)

---

## PART 5 — STUDIO PANEL (RIGHT PANEL)

### 5.1 — Studio Panel Layout

**Panel header:**
- Title: "Studio"
- "New output" button (opens a modal or dropdown to choose the output type to generate)
- Filter/sort dropdown for the output list
- Search bar for outputs

**Output tiles grid:**
The Studio panel renders outputs as tiles in a 2-column grid (or single column on narrow viewport). Each output type has a distinct color and icon:
- Audio Overview: purple, waveform icon
- Video Overview: blue, video camera icon
- Mind Map: teal, node-graph icon
- Study Guide: orange, book icon
- Briefing Document: red, document icon
- FAQ: yellow, question mark icon
- Timeline: indigo, clock/timeline icon
- Flashcards: pink, stack of cards icon
- Quiz: green, checkmark/quiz icon
- Learning Guide: cyan, path/steps icon
- Infographic: violet, chart icon
- Slide Deck: sky-blue, presentation icon
- Data Table: emerald, grid/table icon
- Notes: grey, pencil icon

**Per-output tile:**
- Type icon + label
- Title of output (if named, otherwise "Untitled [Type]" with sequential numbering)
- Generation status: Generating (pulsing border), Ready (normal), Failed (red border with retry)
- Timestamp: "Generated X ago"
- Overflow menu: Rename, Duplicate, Share, Export, Promote to source, Delete
- Click to expand/open the full output viewer (see per-type sections below)

### 5.2 — Output Type: Audio Overviews

#### 5.2.1 — Generation Flow

**Initiating generation:**
User clicks "New output" → selects "Audio Overview" → a configuration modal opens:

**Configuration modal fields:**
- **Format** (required): Brief | Deep Dive | Explainer | Debate | Critique | Lecture
  - Brief: 3–5 min, essential takeaways only
  - Deep Dive: 20–40 min, comprehensive and exploratory
  - Explainer: 10–20 min, educational walkthrough with examples
  - Debate: hosts take opposing sides on the main claims
  - Critique: hosts challenge and interrogate the weakest arguments
  - Lecture: single-host formal monologue, 15–30 min
- **Language** (required): dropdown, same 50+ language list as global settings
- **Custom instructions** (optional): multi-line textarea, unlimited length
  - Placeholder examples shown as grey text:
    - "Focus on the methodology sections only"
    - "Explain the statistics as if to a non-technical executive"
    - "Use a casual, conversational tone. Add humor where appropriate."
    - "Target audience: high school students with no prior knowledge"
- **Topics to focus on** (optional): tag input — user adds topic keywords, e.g., "climate policy", "economic impacts"
- **Topics to exclude** (optional): tag input
- **Audience sophistication level** (optional): slider from "Beginner" to "Expert"
- "Generate" button (primary, full width)

After clicking "Generate":
- Modal closes
- A tile appears in Studio panel with "Generating..." pulsing state
- Toast: "Audio Overview generating in background. Keep working!"
- Generation typically takes 60–180 seconds depending on source volume and format
- When complete: tile updates to "Ready" state, bell icon in notebook header shows a notification dot, toast: "Your Audio Overview is ready!"

#### 5.2.2 — Audio Playback Interface

Clicking a completed Audio Overview tile expands an in-panel audio player:

**Playback controls (full spec):**
- Large play/pause button (primary)
- Seek bar with buffered progress and elapsed/total time
- Playback speed control: 0.5× | 0.75× | 1× | 1.25× | 1.5× | 2× (toggle buttons, current speed highlighted)
- Volume control: slider + mute toggle (saved per-user preference)
- Skip back 10 seconds / Skip forward 30 seconds buttons
- Progress percentage shown as "XX% complete"

**Background playback (critical feature):**
- When navigating away from the Studio panel (opening Source Viewer, switching to Chat), the audio continues playing
- A persistent mini-player bar appears at the very bottom of the notebook view (above the browser chrome) showing: thumbnail, title, play/pause, current time/total time, stop button
- The mini-player persists even when navigating to a different notebook (until stopped or completed)
- On mobile, background playback persists when the app is backgrounded (uses Web Audio API / PWA capabilities)

**Transcript panel:**
- A "Show transcript" toggle below the player
- Expands a scrollable transcript panel
- Current spoken word/sentence is highlighted in real-time as audio plays (synced via timing metadata from TTS API)
- Clicking any word in the transcript seeks the audio to that point
- Transcript is searchable (find and navigate to any phrase)
- Citations in transcript are clickable (same as chat citations)

**Interactive Mode (voice):**
- A "Join conversation" button appears below the playback controls (only for formats that support it: all except Lecture)
- Clicking "Join" shows a microphone permission request if not already granted
- Once microphone is active, the button becomes "I have a question" (pulsing red)
- When the user presses/holds "I have a question", the audio pauses and a recording indicator appears
- User speaks their question
- Releasing the button submits the voice query
- Speech is transcribed (shown in real-time in a transcript bubble)
- The AI processes the query using the source material and generates a voice response in the same voice style as the hosts
- After the AI's response audio plays, the original overview resumes automatically from where it paused
- The interaction is logged in the transcript with a "You asked:" label
- Interactive Mode is only available in English initially; other languages show a "Beta" badge
- Voice interactions are NOT stored in permanent chat history and are NOT logged to any database beyond the current session transcript

**Export & sharing:**
- "Download MP3" button (full audio file)
- "Share" button: generates a shareable link. The link recipient must have notebook access. If the notebook is not shared, clicking Share opens the notebook sharing modal first.
- "View generation prompt" option in the three-dot menu — shows the exact custom instructions and settings used to generate this overview

**Multiple overviews per notebook:**
- Every generated overview appears as a separate tile in the Studio panel
- Tiles are labeled: "Audio Overview 1", "Audio Overview 2", etc. (user-renameable)
- No limit on the number of overviews per notebook (subject to storage tier limits)
- Creating multiple overviews in the same session is allowed (they generate in parallel as background jobs)

### 5.3 — Output Type: Video Overviews

#### 5.3.1 — Standard Video Overview

**Generation configuration modal:**
- **Format**: Brief (3–5 min) | Explainer (10–20 min) — same as Audio
- **Visual style** (10 options, shown as visual preview swatches):
  1. Sketch Note — hand-drawn, whiteboard aesthetic
  2. Kawaii — soft, cute, pastel-colored illustrated style
  3. Professional — clean, corporate, minimal
  4. Scientific — technical diagrams, charts, data-forward
  5. Anime — bold outlines, expressive character-based visuals
  6. Clay — 3D clay-render style, tactile and playful
  7. Editorial — editorial magazine aesthetic, bold typography
  8. Instructional — step-by-step diagram focused, education style
  9. Bento Grid — modular grid layout with segmented information blocks
  10. Bricks — LEGO/block building aesthetic, playful modular
  - "Auto-select best style" toggle (enabled by default) — AI picks the most appropriate style
- **Language**: same dropdown as Audio
- **Target audience**: text input
- **Custom instructions**: multi-line textarea
- **Topics to focus on / exclude**: same as Audio

**Generation behavior:** Same async background job pattern as Audio. Toast on completion.

**Video player interface:**
- Standard HTML5 video player with custom controls
- Play/Pause, seek bar, volume, fullscreen, pip (picture-in-picture)
- Playback speed control: 0.5× | 0.75× | 1× | 1.25× | 1.5× | 2×
- Closed captions toggle (captions are auto-generated from the video narration)
- Chapter markers on the seek bar (generated from the video's structural sections)
- Clicking a chapter marker shows the chapter title in a tooltip and seeks to that section
- A chapters list panel (expandable) shows all chapters with timestamps — clicking navigates to that chapter

**Post-generation editing:**
- After generation, individual slides can be revised
- Clicking any slide in the video opens a "Request revision" panel:
  - "What would you like to change about this slide?" — free text input
  - Stylistic feedback checkbox: "The visual style doesn't match"
  - Factual feedback checkbox: "The information is incorrect or missing something"
  - Submitting regenerates only the affected slide(s), not the entire video
  - The revised video appears as a new version tile (old version preserved)

**Age gate enforcement:**
- Before any Video Overview generation (standard or cinematic), check the user's age gate status in the database
- If not confirmed, show a modal: "Video Overviews are available for users 18 and over. Confirm that you are 18 or older to continue." with "I confirm" and "Cancel" buttons
- Age confirmation is stored in the user's profile (not per-notebook)
- Date of confirmation is logged

#### 5.3.2 — Cinematic Video Overviews (Ultra Tier Only)

Cinematic Video Overviews are powered by Veo 3 (video generation model) and Nano Banana Pro (image generation) combined with the app's AI reasoning layer.

**Differentiation from Standard:**
- Fluid animation (not slide-by-slide transitions)
- Documentary-style narrative arc
- AI generates hundreds of structural and stylistic decisions
- Rich, detailed visuals with depth and motion
- Ideal for complex narratives and academic research

**Ultra-tier gate:**
- For Free/Plus/Pro users: clicking "Cinematic Video Overview" shows a full-screen upgrade modal with a preview of what cinematic video looks like, the Ultra tier price, and a direct upgrade CTA
- The gate is enforced server-side — the generation endpoint rejects non-Ultra requests

**Generation configuration additions (beyond Standard):**
- **Narrative style**: Documentary | Explainer | Story-driven | Data Journalism
- **Pacing**: Slow and deliberate | Moderate | Fast-paced
- **Music** (optional): None | Ambient | Upbeat | Dramatic | Lo-fi

**Generation time**: Cinematic videos take significantly longer (5–20 minutes). The generation toast reflects this: "Your Cinematic Video Overview is generating. This may take 10–20 minutes. We'll notify you."

### 5.4 — Output Type: Mind Maps

#### 5.4.1 — Generation

Configuration modal:
- **Depth**: Overview (top-level themes only) | Standard | Deep (maximum detail)
- **Focus area** (optional): "Limit the mind map to these topics: [tag input]"
- **Language**: dropdown
- "Generate" button

Generation is async (typically 30–90 seconds). Progress state on tile.

#### 5.4.2 — Mind Map Viewer

When opened, the mind map renders in a full-panel interactive viewer that replaces the Studio panel's tile grid (a "Back to Studio" button is visible in the header).

**Canvas controls:**
- Pan: click and drag anywhere on empty canvas
- Zoom: scroll wheel or pinch gesture (mobile). Zoom in/out buttons (+/−) in the corner.
- Fit to screen button: resets zoom and pan to fit all nodes in view
- Fullscreen button: expands to full browser window
- Mini-map: a small overview of the entire graph in the bottom-right corner, showing the current viewport position. Clicking on the mini-map pans to that area.
- Lock/unlock pan: toggles whether the canvas can be panned (useful on mobile to prevent accidental scrolling)

**Node types and rendering:**
- **Root node**: centered, largest, contains the notebook title or primary topic
- **Primary topic nodes**: directly connected to root, medium-large, color-coded by theme
- **Secondary nodes**: connected to primary topics, smaller
- **Detail nodes**: leaf nodes with specific facts, quotes, or data points

**Node interactions:**
- **Click**: Focuses the node (highlights it and its direct connections). Simultaneously opens a side panel showing:
  - The concept name
  - A 2–3 sentence AI-generated explanation
  - The source(s) this concept was derived from (clickable links to open Source Viewer at that passage)
  - A "Explore in chat" button — sends a pre-populated query to the Chat panel: "Tell me more about [concept name]"
  - A "Create note from this" button — creates a new note in Studio Notes with the concept explanation pre-populated
- **Double-click**: Expands the node to show its children if they were collapsed; collapses if expanded
- **Right-click / long-press (mobile)**: Context menu: "Explore in chat", "Open source passage", "Add child note", "Hide this branch", "Export this branch as image"

**Connection (edge) interactions:**
- **Hover over edge**: Shows a tooltip with the relationship type (e.g., "causes", "supports", "contrasts with", "leads to")
- **Click on edge**: Opens a side panel with the AI's explanation of the relationship between the two connected nodes, with source citations

**Mind map toolbar (above the canvas):**
- Layout toggle: Radial (default) | Tree (left-to-right hierarchy) | Force-directed (physics-based organic layout)
- Show/hide labels toggle
- Show/hide edge relationship labels toggle
- Collapse all / Expand all
- "Focus mode": click a node, then click "Focus mode" to show only that node and its direct connections — hides everything else. "Exit focus mode" button to return.
- Search field: type to highlight all nodes containing that text (non-matching nodes are dimmed)
- Color scheme selector: Default | Monochrome | High contrast | Custom (primary/secondary theme colors)

**Download/export:**
- "Download as PNG": full-resolution image of the current viewport
- "Download as SVG": vector format of the full mind map
- "Download full map as PNG": exports the entire mind map regardless of current viewport, at high resolution
- Share via notebook link (recipients see a read-only version of the mind map)

**Mind map regeneration:**
- "Regenerate" button: creates a new mind map version with the current settings
- Old versions are preserved and accessible via a "Versions" dropdown in the toolbar
- User can compare two versions side by side (split view)

### 5.5 — Output Type: Study Guide

**Configuration modal:**
- **Audience level**: Elementary | Middle School | High School | Undergraduate | Graduate | Professional
- **Sections to include** (multi-select checkboxes): Key Concepts | Vocabulary | Summary | Important People/Events | Exam Questions | Discussion Questions | Further Reading
- **Custom instructions**: textarea
- "Generate"

**Study Guide viewer:**
- Rendered in a clean reading view (not raw Markdown)
- Distinct styled sections per section type (Key Concepts in a blue-bordered box, Vocabulary in a word-definition grid, Questions in a numbered list with expandable answer hints)
- "Show answer" toggle on each exam question (answer hidden by default, click to reveal)
- Each section has a "Regenerate this section" button (allows regenerating just one section if the user wants a different version)
- "Convert to note" button at the top
- Export: Download as PDF, Export to Google Docs, Download as Markdown

### 5.6 — Output Type: Briefing Document

**Configuration modal:**
- **Length**: One-pager | Standard (2–4 pages) | Comprehensive
- **Audience**: Executive | Technical | General
- **Sections to include**: Executive Summary | Key Findings | Analysis | Recommendations | Risks & Concerns | Next Steps
- **Custom instructions**: textarea

**Viewer:** Clean document-style rendering with a table of contents at the top. Each section heading is an anchor. Export options same as Study Guide.

### 5.7 — Output Type: FAQ

**Configuration modal:**
- Number of questions: 5 | 10 | 20 | Auto
- **Question tone**: Formal | Conversational | Socratic
- **Focus areas** (optional): tag input for specific topics

**Viewer:** Each Q&A pair rendered as an accordion (question visible, answer expands on click). "Add custom question" button at the bottom — user types a question, AI generates an answer from sources. Export options same as above.

### 5.8 — Output Type: Timeline

**Configuration modal:**
- **Timeline type**: Chronological Events | Process Steps | Project Milestones | Cause & Effect Chain
- **Date format**: Auto-detect | Exact dates | Relative (e.g., "5 years later") | Periods/eras
- **Custom instructions**: textarea

**Viewer:** Interactive horizontal (or vertical on mobile) timeline with:
- Draggable/scrollable timeline bar
- Events rendered as nodes on the timeline
- Clicking an event node opens a detail panel with: event description, source citation, relevance context
- Filter by: date range (slider), tags, source
- Download as PNG, SVG, or PDF

### 5.9 — Output Type: Flashcards

#### 5.9.1 — Generation & Configuration

**Configuration modal:**
- **Card count**: Auto | 10 | 20 | 50 | Custom number
- **Card type**: Term → Definition | Question → Answer | Concept → Explanation | Fill-in-the-blank | True/False
- **Difficulty**: Beginner | Intermediate | Advanced | Mixed
- **Focus topics** (optional): tag input
- **Include images**: toggle (pulls relevant images from source documents for visual cards)
- **Custom instructions**: textarea
- "Generate"

#### 5.9.2 — Flashcard Review Interface

**Study mode interface:**
- Single card displayed, centered, filling most of the panel
- Card front shows the term/question
- "Flip" button OR click/tap the card to reveal the back (smooth 3D flip CSS animation)
- Card back shows definition/answer with source citation
- After flipping, two response buttons appear:
  - "Got it ✓" (green) — card is marked as known and moves to the back of the deck
  - "Missed it ✗" (red) — card is marked as unknown and will appear more frequently
- These responses are persisted to the database immediately so progress survives session closes

**Deck controls:**
- Progress bar showing "X of Y cards reviewed" in current session
- "Shuffle deck" button — randomizes card order
- "Restart deck" button — resets all progress for this session (not the persistent progress)
- "Focus on missed cards" button — creates a sub-deck of only cards marked "Missed it"
- "Keyboard shortcuts" tooltip: ← for "Missed it", → for "Got it", Space to flip

**End-of-deck results screen:**
- Shows: "Session complete! You got X of Y correct (Z%)."
- Visual breakdown: pie chart or bar of Got it vs. Missed it
- "Review missed cards" button (creates a filtered deck of missed cards)
- "Start over" button
- "Export results" button (downloads a CSV of card/result pairs)

**Card management:**
- Individual cards can be deleted (swipe down on mobile, delete button on desktop)
- Deleting a card shows undo toast for 5 seconds
- User can add custom cards to the deck ("Add card" button at the bottom of card list view):
  - Front text input, Back text input, optional image upload
  - Custom cards are marked with a "Custom" badge
- Switching between "Study mode" and "List mode" (all cards shown as a scrollable list for quick review)

**Persistent progress tracking:**
- "Got it" / "Missed it" history is stored in the database per card per user
- The card list view shows each card's last result and review date
- Aggregate stats: lifetime "Got it" rate per card, total reviews, streak days

### 5.10 — Output Type: Quiz

#### 5.10.1 — Generation Configuration

**Configuration modal:**
- **Question count**: 5 | 10 | 20 | 30 | Custom | Unlimited (Plus+)
- **Question types** (multi-select): Multiple Choice (4 options) | Multiple Choice (5 options) | True/False | Short Answer | Fill-in-the-blank
- **Difficulty distribution**: Easy | Balanced | Hard | Custom (slider for each difficulty %)
- **Time limit per question**: None | 15s | 30s | 60s | 120s
- **Shuffle questions**: toggle (default: on)
- **Shuffle answer options**: toggle (default: on)
- **Show explanation after each question**: toggle (default: on)
- **Focus topics** (optional): tag input
- "Generate"

#### 5.10.2 — Quiz-Taking Interface

**Quiz screen layout:**
- Progress bar at the top: "Question X of Y" with percentage complete
- Timer countdown per question (if set) — displayed as a circular countdown ring with color changes: green (>50% remaining), yellow (20–50%), red (<20%). When timer reaches 0, the question is auto-submitted with no answer.
- Question text (large, readable)
- Answer options (multi-choice: radio buttons or click-to-select styled boxes; True/False: two large buttons; Short answer: text input; Fill-blank: inline input)
- "Flag this question" star icon — flags for review at the end
- "Next question" button (active only after an answer is selected, except short answer where the text being non-empty activates it)
- "Submit quiz" button appears on the last question

**Immediate feedback (if enabled in config):**
- After each answer, the selected option highlights green (correct) or red (incorrect)
- The correct answer is highlighted green regardless
- An explanation panel expands below showing: the correct answer rationale + the source passage that the question was derived from (with a link to open the Source Viewer at that passage)
- "Next question" button advances after feedback is reviewed

**Results screen:**
- Large score display: "X / Y correct — Z%"
- Letter grade (A/B/C/D/F based on percentage)
- Time taken vs. time allowed
- "Excellent! / Good job! / Keep practicing!" motivational message based on score
- Breakdown by question type (if multiple types were used)
- Per-question review table: shows each question, the user's answer, the correct answer, and whether it was correct — all expandable
- "Retry missed questions" button (creates a new quiz with only the incorrectly answered questions)
- "Retry full quiz" button
- "Create flashcards from missed questions" button (auto-creates a flashcard deck from the questions the user got wrong)
- "Export results" button: downloads a PDF report of the full quiz with answers and explanations

**Quiz history:**
- Every quiz attempt is logged: date, score, time taken, questions answered
- Accessible from the tile's overflow menu: "View attempt history"
- Historical scores shown as a line chart over time per quiz deck
- Specific cards/questions can be deleted from the quiz ("Delete this question" in the review table)

### 5.11 — Output Type: Learning Guide

**Configuration modal:**
- **Structure**: Linear (sequential modules) | Branching (prerequisite-based paths) | Self-directed (user picks topics)
- **Module count**: Auto | 3 | 5 | 8 | 10
- **Depth per module**: Overview | Standard | Deep
- **Prerequisites**: toggle "Sequence modules so each builds on the last"
- **Include exercises**: toggle — adds practice exercises at the end of each module
- **Language**: dropdown

**Viewer:**
- Navigation sidebar listing all modules as a progress list (completed modules show a checkmark)
- Current module content rendered in the main area
- "Mark as complete" button per module
- "Practice exercise" section at the end of each module (if enabled) — short question or task
- Overall progress bar
- "Certificate of completion" button appears when all modules are completed (generates a PDF certificate for the user)

### 5.12 — Output Type: Infographic

#### 5.12.1 — Generation Configuration

**Configuration modal:**
- **Style** (required, 10 options — visual swatches with preview thumbnails):
  1. Sketch Note
  2. Kawaii
  3. Professional
  4. Scientific
  5. Anime
  6. Clay
  7. Editorial
  8. Instructional
  9. Bento Grid
  10. Bricks
  - "Auto-select" option (default)
- **Content focus**: What key message should this infographic communicate? (textarea, 200 char limit)
- **Data emphasis**: toggle — if sources contain data/statistics, prioritize them visually
- **Include branding instructions** (optional): "Follow these brand guidelines: [textarea]" — user can paste brand colors, fonts, tone guidelines
- **Language**: dropdown
- "Generate"

**Viewer:**
- Full-size rendered infographic image
- Zoom in/zoom out controls
- "Regenerate with same settings" button
- "Regenerate with different style" button (style picker appears inline)
- Age gate applies to Infographic generation (18+, same as Video)
- Export: Download as PNG (high-res), Download as SVG, Copy to clipboard

**Post-generation editing:**
- "Request revision" panel below the infographic
- Free text: "What would you like to change?" e.g., "Make the colors more vibrant", "Add a section on economic impacts", "Make the text larger"
- Submitting regenerates the infographic with the revision applied (new version created)
- Version history accessible via a "Versions" chip in the viewer header

### 5.13 — Output Type: Slide Deck

#### 5.13.1 — Generation Configuration

**Configuration modal:**
- **Slide count**: Auto | 5 | 10 | 15 | 20 | Custom
- **Audience**: Executive | Technical | General | Academic | Marketing
- **Tone**: Formal | Casual | Persuasive | Educational
- **Include**: Cover slide | Agenda slide | Summary slide | Conclusion slide (all toggles, all on by default)
- **Visual style**: Minimal | Bold | Corporate | Illustrated | Data-heavy
- **Custom style instructions** (optional): textarea for brand colors, font preferences, visual direction
- **Custom instructions** (optional): textarea
- "Generate"

#### 5.13.2 — Slide Deck Viewer & Editor

**Slide deck view layout:**
- Left sidebar: filmstrip view of all slides (numbered thumbnails, scrollable)
- Main area: currently selected slide at full size
- Right sidebar: Speaker notes panel (editable rich text)

**Slide navigation:**
- Clicking a thumbnail in the filmstrip opens that slide
- Arrow keys navigate between slides
- Drag thumbnails in the filmstrip to reorder slides
- "Add slide" button at the bottom of the filmstrip (inserts a blank slide after the current one, AI generates content for it based on the notebook)
- "Delete slide" button (with confirmation) in the slide viewer toolbar

**Slide editing:**
- Clicking any text element on the slide makes it directly editable inline
- Changes are auto-saved (debounced 1-second delay)
- Rich text formatting toolbar appears when text is selected: Bold | Italic | Underline | Bullet list | Numbered list | Font size | Text color | Text alignment
- Images on slides can be replaced: click image → "Replace image" → opens an image picker or file upload
- AI-assisted revision per slide: a "Revise this slide" button opens a revision panel with:
  - "What should change?" textarea
  - "Stylistic changes" / "Content changes" classification (optional)
  - Submit: regenerates only this slide (fast, typically <10 seconds)
  - New version replaces the current slide; old version preserved in version history

**Export:**
- "Export as PPTX" button — downloads a proper PowerPoint file with all slides, editable text, speaker notes
- "Export as PDF" button
- "Present" button — enters fullscreen presentation mode (slides fill the screen, arrow key navigation, ESC to exit)

### 5.14 — Output Type: Data Tables

#### 5.14.1 — Generation Configuration

**Configuration modal:**
- **Table structure** (required): User defines the columns they want extracted:
  - "Describe the columns you want: e.g., 'Name, Date, Key Finding, Source Document, Confidence Level'" — freeform textarea
  - OR "Auto-generate structure from sources" toggle
- **Row definition** (required): "What should each row represent? e.g., 'Each clinical trial in the papers', 'Each competitor mentioned', 'Each event in the timeline'"
- **Sorting** (optional): default sort column
- **Filter criteria** (optional): "Only include rows where..." text input
- "Generate"

#### 5.14.2 — Data Table Viewer

**Table rendering:**
- Clean, sortable data table (sortable by clicking any column header, toggles asc/desc/default)
- Column width adjustable by dragging header borders
- Cell content: text truncated with "…" with full content shown in tooltip on hover
- Rows that have citation links show a footnote superscript number — clicking opens Source Viewer at the cited passage
- Sticky header row when scrolling vertically
- Sticky first column (row label) when scrolling horizontally
- Search/filter bar above the table:
  - Global search: highlights all cells containing the query
  - Per-column filter: click filter icon on column header to open a filter panel for that column (text contains, text equals, is empty, is not empty)
- Pagination: 25 | 50 | 100 rows per page (dropdown), with previous/next page navigation

**Cell editing:**
- Double-clicking any cell makes it editable inline
- Changes are saved to the database (as user overrides, separate from the AI-generated version)
- An "AI-generated" vs. "User-edited" cell indicator (small dot in the cell's corner)
- "Reset to AI version" option on edited cells (right-click context menu)

**Export options:**
- "Export to Google Sheets" button — one-click export to a new Google Sheet (requires Google auth)
- "Download as CSV" button
- "Download as Excel (.xlsx)" button
- "Copy table as Markdown" option

**Adding rows/columns:**
- "Add row" button at the bottom of the table — opens an input form for manual row entry
- "Add column" button at the top-right — opens a dialog: "Column name" + "How should the AI determine this column's values?" — AI fills in the new column for all existing rows
- "Delete row" button (per row, right-click context menu or trash icon visible on hover)
- "Delete column" button (column header right-click context menu)

**Regeneration:**
- "Regenerate table" button — re-runs the full table generation (overwrites user edits — shows warning)
- "Regenerate this column" button — re-generates only the values in a selected column (preserves other columns)

### 5.15 — Output Type: Notes

Notes are the free-form user content area of the Studio panel.

**Notes list:**
- Displayed as a scrollable list of note cards below the output tiles
- Each note shows: title (first line or custom title), first 100 characters of content, last edited timestamp, word count, a "source" badge if the note has been promoted to a source

**Creating a new note:**
- "New note" button — creates an untitled note and immediately opens the note editor
- Keyboard shortcut: `Cmd/Ctrl + N` from anywhere in the notebook

**Note editor:**
- Full-panel rich text editor (opens in a panel overlay or splits the Studio panel)
- Rich text toolbar (sticky at top): Bold | Italic | Underline | Strikethrough | H1 | H2 | H3 | Bullet list | Numbered list | Checklist | Block quote | Inline code | Code block | Horizontal rule | Link | Image insert | Table insert
- Note title at the top (large, editable, defaults to "Untitled")
- Auto-save: every 2 seconds of inactivity, note is auto-saved. "Auto-saved" indicator appears briefly in the corner.
- Word count and character count shown in the footer of the editor
- Undo/redo with `Cmd/Ctrl+Z` / `Cmd/Ctrl+Shift+Z`
- Markdown shortcuts supported (typing `## ` creates an H2, typing `- ` creates a bullet, typing ``` ` ``` creates inline code, etc.)
- Image insertion: drag an image into the editor or use the toolbar button (uploads to storage, inserts inline)

**Note toolbar (header):**
- "Export to Google Docs" button
- "Download as Markdown" button
- "Promote to source" button (see Part 3.7)
- "Copy all" button
- Delete note button (with confirmation)
- Note version history: "X versions" link — clicking opens a side panel with all auto-saved versions (timestamp, word count per version), clicking a version shows a diff view with changes highlighted

---

## PART 6 — DEEP RESEARCH SYSTEM

### 6.1 — Fast Research Mode

Fast Research is triggered from the Sources panel Discovery button (see 3.6). It is available to all tiers.

**Technical implementation:**
1. User query is sent to the backend
2. Backend performs 3–5 parallel web searches using the query + context from existing notebook sources
3. Results are deduplicated, ranked by relevance and source quality
4. Top 10–20 results are returned to the UI with: URL, title, domain authority score, date, excerpt
5. Results refresh if the user refines the query

### 6.2 — Deep Research Mode (Plus and above)

**Technical implementation (backend):**
1. User submits research brief
2. System generates a multi-step research plan:
   - Identifies 5–10 sub-questions from the brief
   - Plans 3–5 searches per sub-question
   - Identifies the types of sources to prioritize (academic, news, technical, etc.)
3. Research plan is shown to the user for approval (optional — can skip and auto-execute)
4. Agent executes the plan:
   - Runs web searches
   - Fetches and parses full page content for top results
   - Scores each source for quality, relevance, and bias
   - Discards low-quality sources
   - Tracks all reviewed sources (even rejected ones, shown in a "Reviewed and excluded" section)
5. Synthesis:
   - AI reads all accepted sources
   - Generates a structured report with: Executive Summary, Findings by Sub-question, Supporting Evidence, Contradicting Evidence, Gaps in Research, Suggested Further Reading, Full Citation List
6. Report added as a source; individual source URLs listed for individual addition
7. User can regenerate any section of the report

**Progress UI (live during generation):**
```
[ Deep Research in progress ]

✓ Research plan created (12 sub-questions)
✓ Searching the web...  (47 sources reviewed)
⟳ Evaluating source quality...
  [ ████████░░░░░░░ 55% ]
  Currently reading: "Nature: Coral Reef Bleaching Study 2025"

• Accepted: 23 sources
• Rejected (low quality/irrelevant): 24 sources
• Estimated time remaining: ~4 minutes
```

**Deep Research history:**
- All Deep Research sessions logged per notebook: date, query, source count, report ID
- Accessible from the notebook's overflow menu: "Deep Research history"
- Old reports preserved even when a new research session is run

---

## PART 7 — CROSS-NOTEBOOK QUERYING (GEMINI INTEGRATION)

### 7.1 — Notebook Mounting

Users can "mount" notebooks as queryable data sources in an integrated Gemini-like cross-notebook query interface.

**Mounting flow:**
1. User navigates to a "Cross-Notebook Query" view (accessible from the main app navigation, not within a single notebook)
2. A "Mount notebooks" panel on the left shows all user notebooks with checkboxes
3. User checks 2+ notebooks to mount
4. Mounted notebooks' content is loaded into a combined query context
5. User types a query in the center chat interface
6. The system queries across all mounted notebook sources simultaneously
7. Response includes cross-notebook citations (showing which notebook + which source each piece of information came from)

**Cross-notebook query panel layout:**
- Left: notebook selector (mounted notebooks shown with checkboxes, with source count)
- Center: chat interface (same design as per-notebook chat)
- Right: source panel showing sources from ALL mounted notebooks, organized by notebook with collapsible groups

**Use case examples shown as placeholder suggestions:**
- "Based on my 'Product Research' and 'Market Trends' notebooks, what competitive advantages does this product have?"
- "Synthesize findings from my 'Clinical Study A', 'Clinical Study B', and 'Meta-analysis' notebooks"
- "What do my 'Meeting Notes Q1', 'Meeting Notes Q2', and 'Meeting Notes Q3' notebooks have in common regarding budget concerns?"

**Limitations displayed:**
- Cross-notebook queries do not have the 1M token context window — sources are retrieved via RAG
- Maximum 5 notebooks mountable simultaneously
- Cross-notebook sessions are not saved to any individual notebook's chat history (they have their own separate history)

---

## PART 8 — SHARING & COLLABORATION SYSTEM

### 8.1 — Share Modal

The Share modal opens from the "Share" button in the notebook header. It has three tabs: "Invite people", "Link sharing", "Analytics" (analytics tab only visible to Plus+).

**"Invite people" tab:**
- Email input field with "Send invite" button
- Permission level dropdown per invitee: Viewer | Commenter | Editor
- List of current collaborators: avatar, name/email, permission level, "Remove" button, permission level dropdown (editable by owner)
- Notification: "Invitees will receive an email with a link to this notebook"
- Pending invites section: invites not yet accepted, with "Resend" and "Cancel" options

**"Link sharing" tab:**
- Toggle: "Link sharing off / on"
- When on: two link options:
  - **Full notebook access**: anyone with the link can view all sources, chat, and Studio outputs (read-only)
  - **Chat-only access**: anyone with the link can ask questions via chat and receive AI answers, but cannot see source documents, notes, or Studio outputs
- Copy link button with "Copied!" feedback
- "Reset link" button (invalidates the old link, generates a new one — with warning dialog)
- Share QR code (generates a QR code image that can be downloaded or displayed)

**"Analytics" tab (Plus+ only, minimum 4 shared users to activate):**
- Summary cards: "Total users", "Queries today", "Most active user", "Most accessed source"
- Daily active users chart (line graph, last 30 days)
- Queries per day chart (bar graph, last 30 days)
- Source access table: source name, view count, unique viewers, last accessed
- User activity table: user name/email, total queries, last active, most queried topics
- Export analytics button: downloads CSV of all analytics data

### 8.2 — Chat-Only Shared Notebooks

When a user accesses a notebook via a "Chat-only" link:
- The UI renders only the Chat panel (no Sources or Studio panels, or they are hidden/replaced by a "Chat with this notebook" single-view layout)
- A "Powered by [App Name]" branding badge is shown
- The user can ask questions and receive cited responses
- Citations show the source name but are NOT clickable (clicking a citation shows a tooltip: "Source content is private" rather than opening the viewer)
- The user cannot add sources, create notes, or generate Studio outputs
- The user cannot see other users' chat history

### 8.3 — Notebook-Level Retention Policies (Plus+)

Accessible from the notebook settings (Configure Chat) → "Data Management" section:

- **Chat history retention**: Keep forever | 90 days | 30 days | 7 days | Delete on session end
- **Source files retention**: Keep forever | 1 year | 90 days | Delete when source is removed
- **Studio output retention**: Keep forever | 90 days | 30 days
- **Auto-archive after inactivity**: Never | 90 days | 180 days | 1 year

Changes are applied retroactively on save (sources/chats beyond the new retention period are immediately queued for deletion with a 24-hour grace period shown to the user).

---

## PART 9 — MOBILE EXPERIENCE

### 9.1 — Mobile Layout Architecture

On viewports narrower than 768px:
- All three panels collapse into a bottom tab bar with three tabs: Sources (⊞) | Chat (💬) | Studio (✨)
- The active tab is full-screen
- The tab bar is always visible at the bottom
- The notebook header bar (title, share, settings) is always visible at the top
- Panels do not side-scroll between tabs — each is a distinct full-screen view
- A persistent mini-player bar (for Audio Overview background playback) sits above the tab bar when audio is playing

### 9.2 — Mobile Sources Panel

- Source cards in a full-width list (no grid on mobile)
- Swipe-left on a source card reveals quick actions: Disable, Delete
- Swipe-right on a source card reveals: View source, Rename
- "Add source" floating action button (FAB) in the bottom-right corner
- Camera capture button prominently featured in the Add Source modal

### 9.3 — Mobile Chat Panel

- Chat input always sticks to the bottom of the screen (above the tab bar)
- Keyboard appearance auto-scrolls the chat to keep the input visible
- Long-pressing a chat message opens a context menu (same actions as the desktop toolbar)
- Suggested follow-up chips are horizontally scrollable

### 9.4 — Mobile Studio Panel

- Output tiles in a single-column list
- Audio player mini-player persistently shown when audio is playing
- Flashcard interface is optimized for thumb navigation (Got it/Missed it buttons are large, at the bottom of the screen, sized for easy tapping)
- Mind map: pinch-to-zoom, one-finger pan, double-tap to focus a node
- Video player: standard iOS/Android native video player controls

### 9.5 — Mobile-Specific Features

**One-tap content saving (Share Sheet integration):**
- The app registers as a share target in iOS/Android
- When viewing a web page, PDF, or YouTube video in the system browser, the user can tap "Share" → select the app → a bottom sheet appears to: "Add to existing notebook" (shows notebook list) or "Create new notebook"
- Content is added as a source to the selected notebook

**Mobile camera capture (detailed spec):**
1. User taps "Add source" → "Camera"
2. Device camera opens in a document scanning mode (auto-detects document boundaries with a rectangular overlay)
3. User can take a photo or let auto-capture trigger when a document is detected and stable
4. Preview is shown with options: "Retake", "Crop", "Confirm"
5. Multiple pages can be captured in sequence (each tap adds a page)
6. "Done scanning" button processes all captured pages as a single multi-page source
7. OCR runs on all pages; a title is auto-generated from the first page's content

---

## PART 10 — TIERED ACCESS SYSTEM

### 10.1 — Four-Tier Architecture

| Feature | Free | Plus | Pro ($19.99/mo) | Ultra ($249.99/mo) |
|---|---|---|---|---|
| Notebooks | 100 | 500 | Unlimited | Unlimited |
| Sources per notebook | 50 | 300 | 300 | 300 |
| Chat queries per day | 50 | 500 | 500 | 500 |
| Audio Overviews per day | 3 | 20 | 20 | 20 |
| Deep Research | ❌ | ✅ | ✅ | ✅ |
| Standard Video Overviews | ✅ | ✅ | ✅ | ✅ |
| Cinematic Video Overviews | ❌ | ❌ | ❌ | ✅ |
| Mind Maps | ✅ Basic | ✅ Advanced | ✅ Advanced | ✅ Advanced |
| Flashcard progress saving | Session only | Persistent | Persistent | Persistent |
| Unlimited Quiz generation | ❌ | ✅ | ✅ | ✅ |
| Collaboration analytics | ❌ | ✅ (4+ users) | ✅ | ✅ |
| Custom instructions (chars) | 500 | 10,000 | 10,000 | 10,000 |
| Cross-notebook querying | ❌ | ✅ | ✅ | ✅ |
| Background research (Deep) | ❌ | ✅ | ✅ | ✅ |
| PPTX export | ✅ | ✅ | ✅ | ✅ |
| Chat history retention | 30 days | Permanent | Permanent | Permanent |
| Retention policy control | ❌ | ✅ | ✅ | ✅ |
| Source-read analytics | ❌ | ✅ | ✅ | ✅ |

### 10.2 — Upgrade Prompt Design

Every limit is enforced with two levels of prompting:

**Soft warning (at 80% of limit):**
- A subtle info banner inline with the feature being used
- Example: Below the source count in the panel header: "38/50 sources used. Upgrade for up to 300."
- Dismissable by the user; re-appears after 24 hours

**Hard limit (at 100% of limit):**
- The action that would exceed the limit is blocked at the UI level (button greyed out or shows a lock icon)
- Clicking the blocked action opens a modal that:
  - Names exactly what limit was hit
  - Lists exactly what the user gets if they upgrade (specific numbers, not vague descriptions)
  - Shows the price of the next tier
  - Has a primary "Upgrade" CTA and a secondary "Not now" CTA
  - The modal cannot be bypassed — the user must click "Not now" to dismiss it
- All hard limit logic is also enforced server-side (not just client-side)

### 10.3 — Tier Gating UI Patterns

**Locked features (tier above current):**
- Feature tile or button shows a lock icon + the tier name that unlocks it
- Hovering/clicking shows a tooltip: "Available on Plus — upgrade to unlock"
- The feature is visually present but non-interactive (not hidden entirely — users should see what they're missing)

**Trial access:**
- Plus-tier features can be given a 7-day free trial once per user lifetime
- Trial starts when the user clicks "Try for free" on any locked feature
- Trial countdown shown in the user's account settings: "X days left in your Plus trial"

---

## PART 11 — COMPLETE INFRASTRUCTURE SPECIFICATION

### 11.1 — RAG Pipeline (Retrieval-Augmented Generation)

**Chunking strategy:**
- Chunk size: 512 tokens per chunk (overlap: 64 tokens between adjacent chunks)
- Chunking strategy varies by source type:
  - PDFs: chunk by paragraph/section, respect heading structure
  - YouTube transcripts: chunk by semantic pause / timestamp grouping
  - Audio transcripts: same as YouTube
  - Spreadsheets: chunk by row or group of related rows with column headers included in each chunk
- Each chunk is stored with: chunk_id, source_id, notebook_id, chunk_index, chunk_text, token_count, start_char, end_char, page_number (for PDFs), timestamp (for audio/video)

**Embedding model:**
- Use a high-quality embedding model (e.g., OpenAI `text-embedding-3-large`, Cohere `embed-v3`, or an equivalent open-source model via Hugging Face)
- Embedding dimensions: 1536 (for OpenAI) or 1024 (for alternatives)
- All embeddings stored in the vector database indexed by notebook_id for efficient filtered search

**Vector database:**
- Recommended: pgvector (if PostgreSQL is already in stack), Pinecone, Weaviate, or Qdrant
- Indexes must support filtered queries by notebook_id, source_id, and enabled status
- Similarity search: cosine similarity (not dot product)
- At query time: retrieve top 20 chunks by similarity, then re-rank by a cross-encoder model to get final top 8–12 chunks

**Context assembly:**
- Retrieved chunks + conversation history assembled into the LLM prompt
- Each chunk in the prompt is labeled with its source name and chunk index so the LLM can generate accurate citation references
- If context window allows (< 800K tokens), include full source content rather than just retrieved chunks
- System prompt for every chat query includes: persona (from notebook config), tone, response length, language, and grounding instructions ("Answer strictly based on the provided sources. Never draw on outside knowledge. Every claim must cite a specific source chunk.")

### 11.2 — File Storage & CDN

**Storage structure:**
```
/notebooks/{notebook_id}/sources/{source_id}/original.{ext}  ← original upload
/notebooks/{notebook_id}/sources/{source_id}/extracted.txt   ← extracted text
/notebooks/{notebook_id}/sources/{source_id}/thumbnail.jpg   ← preview thumbnail
/notebooks/{notebook_id}/studio/{output_id}/output.{ext}     ← generated outputs
/notebooks/{notebook_id}/studio/{output_id}/versions/        ← version history
/users/{user_id}/profile/avatar.jpg                          ← user assets
```

**Access control:**
- All URLs are signed (pre-signed S3 URLs or equivalent), expiring in 1 hour
- No public URLs for user content
- File access validated against notebook membership before URL generation

**CDN:**
- Static assets (audio, video, images) served via CDN (CloudFront, Cloudflare, or equivalent)
- Audio files: HTTP range requests enabled (for mid-file seeking)
- Video files: HLS (HTTP Live Streaming) for adaptive bitrate playback

### 11.3 — OCR Pipeline

**OCR service used for:**
- Scanned/image-based PDFs
- Image files (JPG, PNG, GIF, WebP)
- Camera-captured documents

**Pipeline:**
1. Source file arrives at OCR worker
2. If PDF: detect text layer. If text layer exists and > 200 characters per page average, skip OCR (use pdfparse directly). If text layer absent or sparse, send all pages to OCR.
3. If image: send directly to OCR
4. OCR API call (Google Vision, AWS Textract, or Azure Document Intelligence)
5. Response: extracted text with bounding boxes and confidence scores
6. Post-processing: fix common OCR errors, reconstruct paragraph structure, detect tables
7. Handwriting: detected and extracted as best-effort text with a "[handwritten]" annotation
8. Mathematical formulas: detected as "[formula: ...]" placeholders
9. Result stored as `extracted.txt` in source's storage folder
10. Extracted text proceeds to the standard chunking/embedding pipeline

### 11.4 — Speech-to-Text (Two Pipelines)

**Pipeline 1: Audio/Video File Ingestion:**
- Source: uploaded MP3, MP4, WAV, M4A files
- Process: send full file to Whisper API (or Google Speech-to-Text) in batch mode
- Result: timestamped transcript JSON (word-level timestamps if possible)
- Post-processing: paragraph segmentation based on pauses, speaker diarization (detect multiple speakers if present, label as Speaker A / Speaker B)
- Transcript stored as `extracted.txt` plus a separate `transcript_timestamps.json`
- Both are used for the Source Viewer's synchronized text highlighting

**Pipeline 2: Interactive Mode Real-time Transcription:**
- Source: user's microphone during Audio Overview playback
- Process: real-time streaming via WebSocket to STT API (Google Speech-to-Text Streaming, or Whisper via Groq for low latency)
- Requirements: < 500ms latency from end of speech to transcription available
- Interim results shown in real-time in the transcript bubble (greyed text updates as recognition refines)
- Final result sent to LLM for response generation
- This pipeline is completely separate from the ingestion pipeline; it uses a different (faster) STT model

### 11.5 — Text-to-Speech / Audio Generation

**Audio Overview Generation:**
- Two distinct AI voices required (AI Host A, AI Host B)
- Voices must sound natural, conversational, and engaging — not robotic
- Voices must support 50+ languages (each language may have its own voice pair)
- For Interactive Mode: a third voice (or voice adaptation) responds to the user's question — this voice should blend with the existing host voices
- Recommended providers: ElevenLabs (highest quality, best multilingual support), OpenAI TTS, or Google Cloud TTS
- Audio format: MP3, 128kbps minimum, 44.1kHz sample rate
- Each Audio Overview is generated as a single MP3 file
- For long overviews (>20 min): generate in 5-minute segments, concatenate server-side

**Script Generation:**
- A two-pass LLM process:
  - Pass 1: Generate a structured outline of the audio (topics, sub-topics, key points per host)
  - Pass 2: Generate the full dialogue script from the outline, written in natural conversational style with appropriate host banter, analogies, and transitions
- Script is stored alongside the audio file for reference and re-generation purposes
- For Interactive Mode: when a user question is received, a third LLM pass generates a 30–90 second voice response from one of the hosts, then a bridge sentence back to the main topic

### 11.6 — Video Generation Pipeline

**Standard Video Overview:**
- Script generated first (same as Audio Overview but with visual cues added)
- For each section: AI selects or generates a visual (pulled from source doc images, or generated via Nano Banana 2)
- Narration audio generated via TTS
- Slides assembled server-side (ffmpeg for compositing, or a cloud video generation API)
- Output: MP4, H.264, 720p minimum, 1080p preferred

**Cinematic Video (Ultra):**
- Uses Veo 3 API for video clip generation
- Script passed to Veo 3 for scene-by-scene video generation
- AI makes hundreds of styling decisions (scene composition, camera movements, transition styles)
- Clips assembled and narration added server-side
- Output: MP4, H.264, 1080p or 4K

**Infographic Generation:**
- Uses Nano Banana 2 (already being integrated per separate task — connect this pipeline)
- A structured content spec is generated from sources (key stats, themes, data points) and passed to Nano Banana 2 as a detailed prompt with style instructions
- Output: PNG at 2× resolution (for retina display quality), SVG when possible

### 11.7 — Background Job System

**Job types and priorities:**

| Job Type | Priority | Timeout | Retry limit |
|---|---|---|---|
| Source upload & processing | High | 5 min | 3 |
| Audio Overview generation | Normal | 15 min | 2 |
| Video Overview generation | Normal | 45 min | 2 |
| Cinematic Video generation | Low | 120 min | 1 |
| Mind Map generation | Normal | 5 min | 3 |
| Studio text outputs (Study Guide, FAQ, etc.) | Normal | 3 min | 3 |
| Deep Research | Low | 30 min | 2 |
| Infographic generation | Normal | 10 min | 2 |

**Job queue requirements:**
- All jobs must be idempotent (safe to re-run on retry without duplicate output)
- Job status updates must stream to the client in real-time via WebSocket or Server-Sent Events (SSE)
- Jobs should be cancelable by the user
- Failed jobs must send an error notification with a retry CTA
- Job logs must be stored for debugging (last 30 days)

**Recommended: BullMQ (Node.js + Redis), Celery (Python), or Inngest**

### 11.8 — Real-time Updates (WebSocket / SSE)

The following events must be pushed to the client in real-time (not polled):

- Source processing status changes (each state transition)
- Studio output generation progress and completion
- Deep Research progress updates
- Collaborative notebook changes (new sources added, notes edited) by other users
- New messages in shared notebook chats from other users
- Job failure notifications

**Implementation:** WebSocket connections per user session (authenticated), or SSE if bidirectional is not required. Each message includes: event_type, entity_id, updated_at, payload.

### 11.9 — Web Scraping & Search (for Source Ingestion & Deep Research)

**URL source ingestion:**
1. Validate URL is accessible (HTTP HEAD request)
2. Fetch full page HTML (via Playwright headless browser for JS-heavy sites, or simple HTTP fetch for static sites)
3. Extract main content (strip navigation, ads, footers) using a content extraction library (Mozilla Readability, Trafilatura, or Jina AI Reader API)
4. Clean and normalize text
5. If extraction yields < 200 words, classify as "Low content" and warn the user
6. Extract metadata: title, author, publication date, canonical URL
7. Pass extracted text to the standard chunking/embedding pipeline

**YouTube source ingestion:**
1. Extract video ID from URL
2. Fetch transcript via YouTube Data API or a transcript scraping library (youtube-transcript-api)
3. If no transcript available: attempt auto-captions. If no auto-captions: flag as "No transcript available"
4. Process transcript with timestamps
5. Fetch video metadata: title, channel, duration, publish date, thumbnail URL
6. Thumbnail stored and displayed as source card thumbnail

**Web search (for Deep Research):**
- Recommended: Tavily API (designed for LLM workflows, returns clean structured results)
- Alternative: Serper API, Brave Search API, or Bing Search API
- All search queries are deduplicated before execution
- Search results are combined with full-page fetches for top results

### 11.10 — Complete Database Schema

```sql
-- Users (extends existing auth users table)
ALTER TABLE users ADD COLUMN IF NOT EXISTS
  age_verified BOOLEAN DEFAULT FALSE,
  age_verified_at TIMESTAMP,
  tier VARCHAR(20) DEFAULT 'free',  -- free, plus, pro, ultra
  tier_valid_until TIMESTAMP,
  trial_used BOOLEAN DEFAULT FALSE,
  trial_started_at TIMESTAMP,
  output_language VARCHAR(10) DEFAULT 'auto',
  created_at TIMESTAMP DEFAULT NOW();

-- Notebooks
CREATE TABLE notebooks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(150),
  title_auto_generated BOOLEAN DEFAULT TRUE,
  goal VARCHAR(50),            -- exam_prep, research, work, content, personal, other
  goal_custom VARCHAR(200),    -- if goal = 'other'
  persona TEXT,                -- custom instructions (up to 10,000 chars)
  tone VARCHAR(20),            -- formal, balanced, casual, custom
  tone_custom VARCHAR(200),
  response_length VARCHAR(20), -- brief, balanced, detailed, auto
  output_language VARCHAR(10) DEFAULT 'auto',
  is_archived BOOLEAN DEFAULT FALSE,
  is_pinned BOOLEAN DEFAULT FALSE,
  pin_order INTEGER,
  thumbnail_url TEXT,
  last_active_at TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Notebook Collaborators
CREATE TABLE notebook_collaborators (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  notebook_id UUID NOT NULL REFERENCES notebooks(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  email VARCHAR(255),          -- for pending invites
  permission VARCHAR(20) NOT NULL,  -- viewer, commenter, editor
  invite_status VARCHAR(20) DEFAULT 'pending',  -- pending, accepted, rejected
  invite_token VARCHAR(255),
  invited_by UUID REFERENCES users(id),
  invited_at TIMESTAMP DEFAULT NOW(),
  accepted_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Notebook Share Links
CREATE TABLE notebook_share_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  notebook_id UUID NOT NULL REFERENCES notebooks(id) ON DELETE CASCADE,
  link_token VARCHAR(255) UNIQUE NOT NULL,
  access_type VARCHAR(20) NOT NULL,  -- full, chat_only
  is_active BOOLEAN DEFAULT TRUE,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  last_accessed_at TIMESTAMP
);

-- Sources
CREATE TABLE sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  notebook_id UUID NOT NULL REFERENCES notebooks(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id),
  type VARCHAR(30) NOT NULL,   -- pdf, docx, epub, txt, md, csv, xlsx, mp3, mp4, wav, jpg, png, gif, webp, youtube, url, paste, google_doc, google_slides, note_promoted
  title VARCHAR(500),
  original_filename VARCHAR(500),
  file_path TEXT,              -- path in object storage
  file_size_bytes BIGINT,
  mime_type VARCHAR(100),
  word_count INTEGER,
  token_count INTEGER,
  page_count INTEGER,          -- for PDFs
  duration_seconds INTEGER,    -- for audio/video
  url TEXT,                    -- for URL/YouTube sources
  youtube_video_id VARCHAR(50),
  google_doc_id VARCHAR(255),
  thumbnail_url TEXT,
  extracted_text_path TEXT,    -- path to extracted text in storage
  transcript_timestamps_path TEXT, -- for audio/video
  is_enabled BOOLEAN DEFAULT TRUE, -- whether source is active in AI context
  processing_status VARCHAR(30) DEFAULT 'queued',  -- queued, uploading, uploaded, processing, chunking, embedding, ready, failed
  processing_error TEXT,
  processing_started_at TIMESTAMP,
  processing_completed_at TIMESTAMP,
  metadata JSONB,              -- flexible: author, publish_date, channel, etc.
  promoted_from_note_id UUID REFERENCES studio_outputs(id),  -- if promoted from note
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Source Chunks (for RAG)
CREATE TABLE source_chunks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id UUID NOT NULL REFERENCES sources(id) ON DELETE CASCADE,
  notebook_id UUID NOT NULL,   -- denormalized for faster vector search filtering
  chunk_index INTEGER NOT NULL,
  chunk_text TEXT NOT NULL,
  token_count INTEGER,
  start_char INTEGER,
  end_char INTEGER,
  page_number INTEGER,
  start_timestamp FLOAT,       -- for audio/video sources (seconds)
  end_timestamp FLOAT,
  embedding vector(1536),      -- pgvector column (adjust dimensions per model)
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE INDEX ON source_chunks USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
CREATE INDEX ON source_chunks (notebook_id, source_id);

-- Chat Sessions
CREATE TABLE chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  notebook_id UUID NOT NULL REFERENCES notebooks(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id),
  title VARCHAR(255),          -- auto-generated from first message
  message_count INTEGER DEFAULT 0,
  parent_session_id UUID,      -- if this session was branched from another
  created_at TIMESTAMP DEFAULT NOW(),
  last_message_at TIMESTAMP DEFAULT NOW()
);

-- Chat Messages
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
  notebook_id UUID NOT NULL,   -- denormalized
  role VARCHAR(20) NOT NULL,   -- user, assistant
  content TEXT NOT NULL,
  citations JSONB,             -- [{source_id, chunk_id, source_title, chunk_index, passage_preview}]
  suggested_questions JSONB,   -- ["...", "...", "..."]
  source_focus JSONB,          -- [{source_id}] if source-focus was used
  tone_override VARCHAR(50),
  language_override VARCHAR(10),
  version_number INTEGER DEFAULT 1,
  parent_message_id UUID,      -- for edited messages (version tracking)
  is_latest_version BOOLEAN DEFAULT TRUE,
  user_feedback VARCHAR(10),   -- thumbs_up, thumbs_down
  model_used VARCHAR(100),
  tokens_used INTEGER,
  generation_time_ms INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Studio Outputs (all types)
CREATE TABLE studio_outputs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  notebook_id UUID NOT NULL REFERENCES notebooks(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id),
  type VARCHAR(30) NOT NULL,   -- audio_overview, video_overview, cinematic_video, mind_map, study_guide, briefing_doc, faq, timeline, flashcards, quiz, learning_guide, infographic, slide_deck, data_table, note
  title VARCHAR(255),
  config JSONB NOT NULL,       -- generation config (format, language, custom_instructions, etc.)
  status VARCHAR(20) DEFAULT 'queued',  -- queued, generating, ready, failed
  error_message TEXT,
  file_path TEXT,              -- for file-based outputs (audio, video, image)
  content JSONB,               -- for structured outputs (flashcards, quiz questions, table data, notes)
  content_text TEXT,           -- for text outputs (study guide, FAQ, etc. in Markdown)
  version_number INTEGER DEFAULT 1,
  parent_output_id UUID,       -- for version chains
  is_promoted_to_source BOOLEAN DEFAULT FALSE,
  promoted_source_id UUID REFERENCES sources(id),
  generation_prompt TEXT,      -- the exact prompt used to generate
  duration_seconds INTEGER,    -- for audio/video
  slide_count INTEGER,         -- for slide decks
  row_count INTEGER,           -- for data tables
  word_count INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Flashcard Progress
CREATE TABLE flashcard_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  output_id UUID NOT NULL REFERENCES studio_outputs(id) ON DELETE CASCADE,
  card_index INTEGER NOT NULL,
  card_id VARCHAR(100),        -- stable card identifier
  result VARCHAR(20),          -- got_it, missed_it
  total_attempts INTEGER DEFAULT 0,
  got_it_count INTEGER DEFAULT 0,
  missed_it_count INTEGER DEFAULT 0,
  last_attempted_at TIMESTAMP,
  streak INTEGER DEFAULT 0,
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, output_id, card_index)
);

-- Quiz Attempts
CREATE TABLE quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  output_id UUID NOT NULL REFERENCES studio_outputs(id) ON DELETE CASCADE,
  score_correct INTEGER,
  score_total INTEGER,
  score_percentage FLOAT,
  time_taken_seconds INTEGER,
  answers JSONB,               -- [{question_index, user_answer, correct_answer, is_correct}]
  created_at TIMESTAMP DEFAULT NOW()
);

-- Deep Research Sessions
CREATE TABLE deep_research_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  notebook_id UUID NOT NULL REFERENCES notebooks(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id),
  brief TEXT NOT NULL,
  research_plan JSONB,
  status VARCHAR(20) DEFAULT 'queued',
  sources_reviewed INTEGER DEFAULT 0,
  sources_accepted INTEGER DEFAULT 0,
  sources_rejected INTEGER DEFAULT 0,
  report_source_id UUID REFERENCES sources(id),  -- the generated report, added as a source
  accepted_urls JSONB,         -- [{url, title, domain, added_as_source}]
  rejected_urls JSONB,         -- [{url, title, reason_rejected}]
  error_message TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP
);

-- Notebook Analytics
CREATE TABLE notebook_analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  notebook_id UUID NOT NULL,
  user_id UUID,                -- null for anonymous share link accesses
  event_type VARCHAR(50) NOT NULL,  -- chat_query, source_viewed, output_generated, share_link_accessed
  source_id UUID,
  output_id UUID,
  session_id UUID,
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
-- Aggregation view for analytics queries
CREATE MATERIALIZED VIEW notebook_analytics_daily AS
  SELECT notebook_id, DATE(created_at) as date,
    COUNT(DISTINCT user_id) as unique_users,
    COUNT(CASE WHEN event_type = 'chat_query' THEN 1 END) as query_count,
    COUNT(CASE WHEN event_type = 'source_viewed' THEN 1 END) as source_view_count
  FROM notebook_analytics_events
  GROUP BY notebook_id, DATE(created_at);

-- Source Annotations (user notes on source passages)
CREATE TABLE source_annotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id UUID NOT NULL REFERENCES sources(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  chunk_id UUID REFERENCES source_chunks(id),
  page_number INTEGER,
  annotation_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- User Age Verification (stored separately for privacy)
CREATE TABLE user_age_verifications (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  verified BOOLEAN DEFAULT FALSE,
  verified_at TIMESTAMP,
  ip_address_hash VARCHAR(255)  -- hashed, for fraud detection
);

-- Retention Policy Log
CREATE TABLE retention_policy_executions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  notebook_id UUID NOT NULL,
  policy_type VARCHAR(50),
  items_deleted INTEGER,
  executed_at TIMESTAMP DEFAULT NOW()
);
```

---

## PART 12 — ACCESSIBILITY & INTERNATIONALISATION

### 12.1 — Accessibility Requirements (WCAG 2.1 AA minimum)

**Semantic HTML:**
- All panels must use appropriate landmark roles: `<nav>`, `<main>`, `<aside>`, `<section>`, `<article>`
- All interactive elements must be focusable via keyboard in a logical tab order
- All buttons must have accessible names (via `aria-label` when icon-only)
- All form inputs must have associated `<label>` elements
- All dialogs/modals must trap focus when open and restore focus to the trigger element when closed
- All dynamic content updates (loading states, new messages, status changes) must announce to screen readers via `aria-live` regions

**Color and contrast:**
- All text meets minimum 4.5:1 contrast ratio against its background (3:1 for large text)
- No information is conveyed by color alone (status badges use both color AND icon AND text)
- Dark mode and light mode both meet contrast requirements independently

**Motion and animation:**
- All animations respect `prefers-reduced-motion` media query
- When reduced motion is preferred: disable transitions, replace animated spinners with static indicators, disable mind map physics animation
- Audio/video media does not autoplay

**Focus management:**
- Custom focus ring visible on all interactive elements (override browser default only with a more visible custom ring)
- Skip navigation link at the very top of every page: "Skip to main content"

**Keyboard navigation:**
- The mind map must be fully navigable via keyboard: Tab to move between nodes, Enter to select/open, arrow keys to move to adjacent nodes
- The Audio Overview player must be fully operable via keyboard
- All modals can be dismissed with Escape
- Drag-and-drop operations must have keyboard equivalents (cut/paste or move up/down buttons)

**Screen reader support:**
- All source processing status changes must be announced
- Chat message generation ("AI is typing...") must be announced when it starts and when it completes
- Citation numbers must announce their content on focus: "Citation 3: Source Title, passage 3"
- Mind map nodes must announce their label and connection count on focus

### 12.2 — Internationalisation (i18n)

**UI translation:**
- All UI strings must be extracted to translation keys (do not hardcode user-facing strings)
- Priority translation languages: English, Spanish, French, German, Japanese, Portuguese, Chinese (Simplified)
- Date/time formats must respect the user's locale
- Number formatting (thousand separators, decimal points) must respect locale
- RTL (right-to-left) layout support required for Arabic and Hebrew

**Content language vs. UI language:**
- The UI language (labels, buttons, navigation) is controlled by the user's browser locale or a language setting in their profile
- The AI output language (chat responses, Studio outputs) is controlled per-notebook in the Configure Chat panel
- These are completely independent settings

---

## PART 13 — PERFORMANCE REQUIREMENTS

**Page load and rendering:**
- Initial page load (Dashboard): Time-to-interactive < 2 seconds on a 25 Mbps connection
- Notebook open: Sources panel populated < 500ms, Chat panel ready for input < 500ms
- Chat response streaming: First token visible < 1 second after submission
- Source card rendering: Virtualized list (only render visible cards) — smooth scrolling with 100+ sources
- Mind map: Initial render < 2 seconds for notebooks with up to 50 sources; < 5 seconds for 300 sources

**Search:**
- Global search results: < 500ms from query (debounced at 300ms)
- In-source search results: < 200ms (client-side)

**Caching:**
- Notebook list cached in the client with stale-while-revalidate strategy
- Source thumbnails cached in browser (1-week cache headers)
- Audio/video files cached at CDN edge

**Pagination and virtualization:**
- Dashboard: paginate or infinitely scroll after 20 notebooks
- Source list: virtualized scroll (react-window or equivalent)
- Chat history: paginated with "Load earlier messages" button (50 messages per page)
- Data tables: paginated (25/50/100 rows per page)

---

## PART 14 — PRIVACY & SECURITY

### 14.1 — Data Handling Rules

**Non-training guarantee:**
- Every API call to the LLM provider must include parameters that opt out of training data usage (e.g., OpenAI's `user` parameter, Anthropic's `metadata.user_id`, or provider-specific headers)
- This must be verifiable — log the API calls in the dev environment and confirm the opt-out parameter is present on every call

**Data isolation:**
- A user can never query sources they do not have access to
- RAG retrieval queries must always include a `WHERE notebook_id = ? AND user_has_access(notebook_id, user_id)` filter at the vector database level — never rely solely on application-layer filtering
- Shared notebooks with "chat-only" access must not return any source text in API responses (even as citations) — only synthesized answers with source names

**Encryption:**
- All user data encrypted at rest (AES-256 or equivalent)
- All data in transit encrypted (TLS 1.3 minimum)
- Source files encrypted with per-notebook encryption keys (not a shared key)
- User passwords hashed with bcrypt (cost factor 12+) or Argon2

**Audit logging:**
- All authentication events: login, logout, password change, OAuth token refresh
- All source access events (who, when, which source)
- All share link access events
- All notebook deletion events (soft-deleted and logged for 90 days before permanent deletion)
- Audit logs are immutable (append-only, no update or delete)

### 14.2 — Age Gating

- Video Overview (standard and cinematic) generation is restricted to users 18+
- Infographic generation is also age-gated (18+)
- On first attempt to generate an age-gated output: show modal with age confirmation
- Confirmation stored per user (not per-session)
- Date and IP hash of confirmation stored in `user_age_verifications` table

---

## PART 15 — COMPLETE API SPECIFICATION

All new API endpoints follow RESTful conventions. Authentication via Bearer token in Authorization header.

### Notebooks
```
GET    /api/notebooks                     List all notebooks (paginated)
POST   /api/notebooks                     Create notebook
GET    /api/notebooks/:id                 Get notebook detail
PATCH  /api/notebooks/:id                 Update notebook (title, config, etc.)
DELETE /api/notebooks/:id                 Delete notebook (soft delete)
POST   /api/notebooks/:id/archive         Archive notebook
POST   /api/notebooks/:id/pin             Pin notebook
POST   /api/notebooks/:id/unpin           Unpin notebook
POST   /api/notebooks/:id/duplicate       Duplicate notebook
GET    /api/notebooks/:id/analytics       Get notebook analytics (Plus+)
```

### Sources
```
GET    /api/notebooks/:id/sources                   List sources
POST   /api/notebooks/:id/sources                   Create source (multi-part upload)
GET    /api/notebooks/:id/sources/:sid              Get source detail
PATCH  /api/notebooks/:id/sources/:sid              Update (rename, toggle enabled)
DELETE /api/notebooks/:id/sources/:sid              Delete source
POST   /api/notebooks/:id/sources/:sid/retry        Retry failed processing
GET    /api/notebooks/:id/sources/:sid/content      Get source content / signed URL
GET    /api/notebooks/:id/sources/:sid/chunks       Get chunks (for source viewer)
POST   /api/notebooks/:id/sources/discover          Source discovery query
POST   /api/notebooks/:id/sources/deep-research     Start deep research
GET    /api/notebooks/:id/sources/deep-research/:rid  Get research session status
```

### Chat
```
GET    /api/notebooks/:id/sessions                  List chat sessions
POST   /api/notebooks/:id/sessions                  Create new session
GET    /api/notebooks/:id/sessions/:sid             Get session with messages
DELETE /api/notebooks/:id/sessions/:sid             Delete session
POST   /api/notebooks/:id/sessions/:sid/messages    Send message (streaming SSE)
PATCH  /api/notebooks/:id/sessions/:sid/messages/:mid  Edit message
DELETE /api/notebooks/:id/sessions/:sid/messages/:mid  Delete message
POST   /api/notebooks/:id/sessions/:sid/messages/:mid/feedback  Submit feedback
```

### Studio Outputs
```
GET    /api/notebooks/:id/outputs                   List outputs
POST   /api/notebooks/:id/outputs                   Create output (trigger generation)
GET    /api/notebooks/:id/outputs/:oid              Get output detail + content
PATCH  /api/notebooks/:id/outputs/:oid              Rename output
DELETE /api/notebooks/:id/outputs/:oid              Delete output
POST   /api/notebooks/:id/outputs/:oid/regenerate   Regenerate output
GET    /api/notebooks/:id/outputs/:oid/status       Get generation job status (SSE)
GET    /api/notebooks/:id/outputs/:oid/download     Get signed download URL
POST   /api/notebooks/:id/outputs/:oid/promote      Promote to source
POST   /api/notebooks/:id/outputs/:oid/export/gdocs Export to Google Docs
POST   /api/notebooks/:id/outputs/:oid/export/sheets Export to Google Sheets
```

### Flashcards & Quizzes
```
GET    /api/outputs/:oid/flashcard-progress              Get user's progress
PUT    /api/outputs/:oid/flashcard-progress/:card_id     Update card result
DELETE /api/outputs/:oid/flashcard-progress              Reset all progress
GET    /api/outputs/:oid/quiz-attempts                   List attempts
POST   /api/outputs/:oid/quiz-attempts                   Submit quiz attempt
GET    /api/outputs/:oid/quiz-attempts/:aid              Get attempt detail
```

### Sharing & Collaboration
```
GET    /api/notebooks/:id/collaborators           List collaborators
POST   /api/notebooks/:id/collaborators           Invite collaborator
PATCH  /api/notebooks/:id/collaborators/:cid      Update permission
DELETE /api/notebooks/:id/collaborators/:cid      Remove collaborator
GET    /api/notebooks/:id/share-links             List share links
POST   /api/notebooks/:id/share-links             Create share link
DELETE /api/notebooks/:id/share-links/:lid        Revoke share link

GET    /api/share/:token                          Resolve share link (public, no auth)
```

### Cross-Notebook
```
GET    /api/cross-notebook/sessions               List cross-notebook sessions
POST   /api/cross-notebook/sessions               Create session (mount notebooks)
POST   /api/cross-notebook/sessions/:sid/messages Send cross-notebook query
```

---

## PART 16 — ANIMATIONS & MICRO-INTERACTIONS (COMPLETE LIST)

Every interaction below must have a specified transition. No interaction should feel abrupt or instantaneous unless it improves clarity.

| Interaction | Animation Spec |
|---|---|
| Notebook card hover | box-shadow increase + translateY(-2px), 150ms ease |
| Panel collapse/expand | width transition, 200ms ease-in-out |
| Modal open | opacity 0→1 + scale 0.95→1, 200ms ease |
| Modal close | opacity 1→0, 150ms ease |
| Toast appear | translateY(20px)→0 + opacity, 250ms ease |
| Toast dismiss | opacity 1→0, 200ms ease |
| Source card added | slide-in from right, 200ms ease |
| Source card removed | fade-out + collapse height, 250ms ease |
| Chat message appear | fade-in + translateY(8px)→0, 200ms ease |
| Chat typing indicator | three dots pulse, staggered 200ms |
| Citation chip hover | background lightens, underline appears, 100ms |
| Source viewer open | slide-in from right (overlay) or height expand (split), 250ms ease |
| Flashcard flip | 3D rotateY(180deg), 350ms ease, CSS transform-style: preserve-3d |
| Mind map node click | selected node scales to 1.1, edges highlight, 150ms |
| Mind map zoom | smooth, 60fps, no jank |
| Studio tile generating | pulsing border animation, 1.5s loop |
| Studio output complete | tile border turns solid green briefly, 500ms, then reverts |
| Audio player play | playback icon cross-fades between play↔pause, 100ms |
| Progress bar fill | smooth width transition, 300ms |
| Tier limit modal | same as standard modal, backdrop is darker (0.7 opacity) |
| Drag-and-drop active | dragged item at 0.9 opacity, drop target highlights with dashed border |
| Tab active (mobile) | active tab icon scales to 1.1 + color change, 150ms |
| Dark/light mode toggle | full-page color transition, 300ms (use CSS custom properties) |

---

## PART 17 — ERROR HANDLING (EXHAUSTIVE)

Every error case must have a user-facing message, a resolution path, and a log entry. Never show raw error codes or stack traces to users.

| Error | User-facing message | Resolution path |
|---|---|---|
| Source upload fails (network) | "Upload failed. Check your connection and try again." | Retry button |
| Source too large | "This file exceeds the X MB limit. Compress it and try again." | Link to compression guide |
| Source format not supported | "We don't support this file type yet. Supported formats: [list]" | No retry needed |
| YouTube no transcript | "No transcript available for this video." | Suggest downloading audio and uploading as MP3 |
| URL not reachable | "We couldn't access this URL. Check that it's public." | Retry + edit URL option |
| URL low content | "This page has very little text content. Results may be limited." | Warning, but allow adding |
| Source processing timeout | "Processing is taking longer than expected. We'll notify you when done." | Auto-retry in background |
| Source processing error | "We had trouble processing this source. [error type]" | Retry button + support link |
| Chat LLM error | "Something went wrong generating a response. Try again." | Retry button auto-shown |
| Chat no sources | "Add at least one source to start chatting." | "Add source" CTA |
| Generation job timeout | "Generation timed out. Try again with fewer sources or a shorter format." | Retry button |
| Generation job failed | "We couldn't complete this output. Error: [friendly error type]" | Retry button |
| Deep Research failed | "Deep Research encountered an error. Your partial results are saved." | View partial + retry |
| Export to Google Docs (auth expired) | "Your Google connection expired. Reconnect to export." | Reconnect Google button |
| Export to Sheets (auth expired) | Same | Same |
| File download (expired URL) | "This download link has expired. Generating a new one..." | Auto-regenerate signed URL |
| Tier limit hit | Feature-specific message (see Part 10) | Upgrade CTA |
| Age gate required | "This feature is available for users 18 and older." | Age confirmation modal |
| Collaborator invite failed (invalid email) | "This email address doesn't look right." | Inline validation |
| Share link revoked | "This link is no longer active." | 404 page with "Request access" option |
| Session expired | "Your session expired. Sign in again to continue." | Redirect to login, preserve return URL |
| Network offline | "You're offline. Some features are limited until your connection is restored." | Banner at top of page |
| LLM rate limit | "Too many requests. Please wait a moment and try again." | Auto-retry with exponential backoff |

---

## PART 18 — DELIVERABLES & FINAL QA CHECKLIST

### Engineering Deliverables

- [ ] Updated file/component tree (complete, every file added or modified)
- [ ] Database migration files for all new tables and indexes
- [ ] `.env.example` with every new environment variable documented
- [ ] Infrastructure setup guide for every new third-party service
- [ ] API documentation for every new endpoint (request/response shapes)
- [ ] Background job documentation (job types, retry logic, timeout values)
- [ ] A note for every NotebookLM feature that could not be replicated at full fidelity, with the specific gap and proposed workaround

### QA Verification Matrix

**Smoke tests (run after each build):**
- [ ] Create notebook → add PDF source → chat with citation → save as note → verify all three panels functional
- [ ] Generate Audio Overview → play → verify playback controls work → download as MP3
- [ ] Generate Mind Map → click a node → verify source viewer opens at correct passage
- [ ] Generate Flashcards → review 5 cards → mark Got it / Missed it → refresh page → verify progress persisted
- [ ] Share notebook with chat-only link → open link in incognito → verify sources not visible → verify chat works

**Regression tests (run before each release):**
- [ ] Every existing app feature still functions exactly as before — run the existing test suite and verify zero regressions
- [ ] All existing routes still resolve
- [ ] Existing auth flow unchanged
- [ ] Existing billing/subscription system unchanged

**Tier gating tests:**
- [ ] Free user: hit 50 sources limit → verify upgrade modal appears and blocks adding more
- [ ] Free user: hit 3 Audio Overviews/day → verify hard limit triggers
- [ ] Free user: attempt Deep Research → verify locked state and upgrade prompt
- [ ] Free user: attempt Cinematic Video → verify locked state
- [ ] Plus user: custom instructions capped at 10,000 characters → verify
- [ ] Ultra user: Cinematic Video generates successfully

**Cross-browser / device tests:**
- [ ] Chrome latest ✓ / Firefox latest ✓ / Safari latest ✓ / Edge latest ✓
- [ ] iOS Safari (latest) ✓ / Android Chrome (latest) ✓
- [ ] Screen reader test with VoiceOver (macOS) and NVDA (Windows) — navigate full notebook creation flow
- [ ] Keyboard-only navigation test — complete entire notebook workflow without mouse

**Performance tests:**
- [ ] Notebook with 50 sources opens in < 2 seconds
- [ ] Chat response first token visible in < 1 second (streaming)
- [ ] Audio Overview generation completes within timeout windows
- [ ] Dashboard with 100 notebooks scrolls smoothly (60fps)

**Security tests:**
- [ ] Attempt to access another user's notebook source via direct URL → verify 403
- [ ] Attempt to query RAG pipeline with a notebook_id the user does not own → verify rejected at API level
- [ ] Attempt to access a revoked share link → verify 404
- [ ] Chat-only share link: confirm API response never returns source document content
- [ ] Verify LLM API calls include non-training opt-out parameter
- [ ] Upload a file with a mismatched extension (rename .exe to .pdf) → verify MIME type validation rejects it

---

## PART 19 — HANDOFF CHECKLIST

Before starting, make sure you have provided your AI agent with:

- [ ] Complete codebase access (or zip of all source files)
- [ ] Your tech stack: frontend framework, backend language, database name and version
- [ ] Your AI/LLM provider and which model you are currently calling
- [ ] Your current file storage setup (S3 bucket name, GCS bucket, Supabase Storage bucket, etc.)
- [ ] Your billing and subscription system details
- [ ] Whether any vector DB or RAG infrastructure already exists
- [ ] Your current auth system (JWT, session-based, OAuth provider)
- [ ] Link to your Nano Banana 2 image generation integration (to connect for Video Overviews and Infographics)
- [ ] Any design system, component library, or style guide the new UI must conform to
- [ ] Any existing API rate limits or quotas to be aware of
- [ ] Your deployment environment (Vercel, AWS, GCP, self-hosted, etc.)
- [ ] Any compliance requirements (HIPAA, FERPA, GDPR, SOC 2, etc.) that affect how user data is stored

---

*This specification was researched and compiled from Google NotebookLM's complete 2026 feature set. All features described reflect real shipping functionality as of April 2026.*
