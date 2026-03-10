---
name: dashboard-community-post-details
overview: When clicking a "Temas recientes" card on the right sidebar, open a detailed discussion view that shows the full post, reactions and replies, similar to the provided screenshot, using mocked data.
todos:
  - id: analyze-current-community-sidebar
    content: Review the current "Temas recientes" implementation in the right sidebar to understand how topics are rendered and how navigation/state is currently handled.
    status: pending
  - id: extend-mock-community-data
    content: Extend the existing community/topics mock data to include full post content, author, timestamps, reactions and replies needed for the detailed view.
    status: pending
  - id: design-post-detail-ux
    content: Define whether the post detail opens as a full page view, a centered panel, or an overlay, and sketch the structure to closely match the reference screenshot.
    status: pending
  - id: implement-post-detail-view
    content: Implement a dedicated Community Post Detail view/component that renders full post info, reactions, and reply area with the dark UI style.
    status: pending
  - id: wire-navigation-from-recent-topics
    content: Make "Temas recientes" cards clickable and navigate/select the corresponding post detail using either routing or shared state.
    status: pending
  - id: polish-styles-and-responsiveness
    content: Refine spacing, typography, colors and responsive behavior so the detail view resembles the screenshot and works on common breakpoints.
    status: pending
  - id: basic-validation
    content: Manually test clicking different topics, loading their details, and responding, ensuring only mocked data is used and no errors appear.
    status: pending
isProject: false
---

## Goal

Allow the user to click on a card in **"Temas recientes"** (right sidebar) and see a **detailed discussion view** similar to the provided screenshot: full post title and content, author, timestamp, category/status, reactions (emojis/contadores) and a reply area with existing responses, all within the same dark themed UI.

## Architecture and folder structure

- **Community data & types**:
  - Reuse or extend the existing community/topic data under `src/modules/dashboard/data/` (for example `topics.ts`).
  - Add a new mock data file or extend the existing one to represent:
    - Post content, author, timestamp.
    - Reaction counts.
    - Replies/comments list.
- **Views and components**:
  - Keep sidebar list under `src/modules/dashboard/components/` (e.g. `RightSidebar`, `RecentTopicsList`).
  - Add a dedicated **post detail** view and related components, for example:
    - `src/modules/dashboard/views/CommunityPostView.tsx` – full-page/detail view for a selected post.
    - Or, alternatively, `CommunityPostPanel.tsx` if implemented as an overlay/panel.
  - Reuse existing layout patterns (App layout, main content area) so the new view fits the current dashboard shell.
- **Routing / state**:
  - If routing is already in place:
    - Add a route such as `/community/post/:id` that renders `CommunityPostView`.
  - If there is no routing:
    - Extend the Zustand (or equivalent) store to hold `selectedPostId` and a `viewMode` (`'dashboard' | 'postDetail'`), toggling between them.

## Data model and mocking strategy

- **Post**:
  - Type: `CommunityPost` with fields like:
    - `id`, `title`, `category`, `status`, `authorName`, `authorAvatar?`, `createdAt`, `content`.
- **Reactions**:
  - Type: `CommunityReaction` with fields like:
    - `emoji` (e.g. 👍, ❤️, 😮), `label`, `count`.
- **Replies / comments**:
  - Type: `CommunityReply` with fields like:
    - `id`, `authorName`, `createdAt`, `content`, `isModerator?`.
- **Mock data**:
  - For each topic shown in "Temas recientes", create a corresponding `CommunityPost` with:
    - Realistic content (parráfo como el de la imagen).
    - A set of reaction counters.
    - One or more replies (even if empty list for some posts).

## UI and behavior

- **Post detail layout** (similar to image):
  - Header row:
    - Back button (e.g. `<` / "Volver") on the left to return to the main dashboard / sidebar.
    - Optional page title or breadcrumb.
  - Post card:
    - Author avatar + name + "tiempo" (e.g. "8 minutos").
    - Post title prominently.
    - Category/status pill (e.g. "HomicidiosUY", "Activo").
    - Main content text (one or more paragraphs).
  - Reactions row:
    - One row with reaction chips (emoji + count) similar to the screenshot.
    - A "Responde" / "Responder" button aligned to the right.
  - Replies section:
    - Title "Respuestas" or similar.
    - List of replies (author, timestamp, text).
    - Empty state text if there are no replies (e.g. "Sin respuestas").
  - Reply input:
    - Textarea or input + "Responder" button (functional or mocked, según el alcance del proyecto actual).

## Integration from "Temas recientes"

- **Clickable cards**:
  - Ensure each card in "Temas recientes" has access to the corresponding post `id`.
  - On click:
    - With routing:
      - Navigate to `/community/post/:id`.
    - Without routing:
      - Update store `selectedPostId` and toggle `viewMode` to `'postDetail'`.
- **Back navigation**:
  - In the detail view, the back button should:
    - With routing: navigate back to the dashboard route.
    - Without routing: set `viewMode` back to `'dashboard'`.
- **Data binding**:
  - The detail view finds the selected `CommunityPost` by `id` in the mock data.
  - Reactions and replies render from the associated mock arrays.

## Styling and consistency

- Use the same **dark theme** as the dashboard:
  - Background similar to the screenshot (black/dark gray).
  - Cards with soft shadow and rounded corners.
- Text:
  - Maintain Spanish labels: "Temas recientes", "Responder", "Respuestas", etc.
  - Ensure hierarchy: title > content > meta info.
- Responsive behavior:
  - On desktop, the detailed view should expand horizontally like the screenshot.
  - On smaller widths, ensure content wraps nicely and remains readable.

## Accessibility and UX

- Use proper semantics for:
  - Heading levels for post title and sections.
  - `button` elements for back, reactions and "Responder".
- Provide `aria-label`s where icons do not have text (e.g. back arrow).
- Keyboard navigation:
  - Cards in "Temas recientes" should be focusable and activable via keyboard.
  - The back button and reply button should be reachable via Tab.

## Implementation steps

1. **Analyze current right sidebar and store/routing** to understand how "Temas recientes" is built and how state/navigation are handled.
2. **Extend mock community data** in `src/modules/dashboard/data/` to include full post bodies, reactions and replies for each topic.
3. **Define types/interfaces** for `CommunityPost`, `CommunityReaction`, and `CommunityReply` and update components to use them.
4. **Implement the post detail view** (`CommunityPostView` or `CommunityPostPanel`) matching the screenshot: header, post card, reactions row, replies list and reply area.
5. **Wire navigation from sidebar cards** so clicking a topic opens the corresponding detail, and the back button returns to the main dashboard view.
6. **Polish styles and responsiveness**, ensuring the layout and colors closely resemble the reference screenshot and match existing design tokens.
7. **Manually validate the flow**: click several topics, open/close details, check that the correct mocked content, reactions and replies display without runtime or TypeScript/linter errors.