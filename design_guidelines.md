# ExecPath Design Guidelines

## Design Approach
**Selected Approach:** Design System (Productivity-focused)
**Primary Reference:** Linear, Notion, Asana - Modern productivity tools with clean interfaces
**Justification:** Executive coaching platform requiring efficiency, clarity, and professional aesthetics for time-constrained users

## Color System

### Base Colors
- **Background:** #FAFBFC
- **Surface/Card:** #FFFFFF
- **Border/Divider:** #E6E9EE

### Text
- **Primary:** #1F2937 (12:1 contrast ratio with background)
- **Secondary:** #6B7280

### Brand & Actions
- **Primary:** #0A66FF (hover: #0958E6, active: #084FC0)
- **Secondary:** #1F2937 (hover: #111827)
- **Accent:** #F59E0B (for success/CTA accents)
- **Success:** #10B981 (hover: #0EA46C)
- **Error:** #EF4444
- **Disabled:** #9CA3AF (50% opacity)

### Contrast Notes
Primary on white: 5.4:1 (WCAG AA compliant)

## Typography Scale

**Font Families:** 
- Headings/Body: Inter
- Code/Monospace: Source Code Pro

### Hierarchy
- **Display/Page Title:** 28px/36px line-height, weight 700, -0.01em letter-spacing
- **H1:** 22px/30px, weight 600
- **H2:** 18px/26px, weight 600
- **H3:** 16px/24px, weight 600
- **Body Large:** 16px/24px, weight 400
- **Body Regular:** 14px/24px, weight 400
- **Caption:** 12px/16px, weight 400
- **Code:** 13px/18px (Source Code Pro)

## Layout System

### Spacing Primitives
Use Tailwind units: 2, 4, 8, 12, 16, 20, 24, 32, 48 for consistent spacing

### Grid Structure
- **Desktop (≥1280px):** 3-column layout (260px nav, auto main, 340px insights rail)
- **Tablet (992-1279px):** 2-column (260px nav, content)
- **Mobile (<992px):** Single column with sticky header
- **Container max-width:** 1440px centered
- **Gutters:** 20px

### Layout Primitives
- Page-level: CSS Grid
- Component-level: Flexbox

## Component Library

### Buttons
- **Height:** 44px
- **Padding:** 0 20px horizontal
- **Border-radius:** 6px
- **Primary:** Filled with Primary color #0A66FF, white text
- **Secondary:** 2px outline with border color #E6E9EE
- **Transitions:** 160ms cubic-bezier(0.4,0,0.2,1)
- **Disabled:** 50% opacity, no pointer events

### Input Fields
- **Height:** 42px
- **Border-radius:** 6px
- **Padding:** 0 12px horizontal
- **Focus state:** 2px ring, rgba(10,102,255,0.18)

### Cards
- **Border-radius:** 14px
- **Padding:** 16px
- **Background:** #FFFFFF
- **Shadow:** Subtle 0 4px 10px rgba(2,8,23,0.04)
- **Hover:** Elevate shadow, translate Y -2px

### Modals
- **Max-width:** 720px
- **Border-radius:** 12px
- **Overlay:** rgba(2,8,23,0.4)
- **Close button:** Top-right placement

### Data Tables
- **Row height:** 48px (dense)
- **Header:** Sticky with backdrop blur
- **Hover:** Row background #F8FAFC
- **Columns:** Resizable

### Avatars & Badges
- **Sizes:** 40px, 32px (circular)
- **Badges:** Small size, Accent color

## Page-Specific Layouts

### Landing Page
- **Hero:** Two-column grid (56% calendar preview left, 40% recommended path right), max-height 600px, padding 48px 32px
- **Hero overlay:** Linear gradient rgba(2,8,23,0.03) to transparent
- **Calendar preview:** Responsive mini-calendar (340px min-width desktop) with scheduled study blocks
- **Recommended path:** Stacked cards with progress bars and primary CTA
- **Feature highlights:** 3-column grid
- **Enterprise logos:** Social proof section
- **Top nav:** Logo left, product links center, CTA right

### Dashboard
- **Left sidebar:** 260px vertical nav with icons and labels (Goals, Paths, Calendar, Reports)
- **Main area:** Active goal hero, 3 stat cards (progress %, study hours, next milestone), goal timeline (horizontal), activity feed
- **Right rail (340px):** Personalized recommendations with "Add to calendar" CTA and course cards
- **Header:** Sticky with search and user menu

### Goal Editor
- **Top:** Goal header with title, owner, deadline, progress bar
- **Body:** Rich text editor area with milestone list showing effort/time estimates
- **Right sidebar:** Course suggestions, time-to-complete estimates, auto-schedule button

### Course Catalog
- **Search & filters:** Provider, duration, level, entitlement filters at top
- **Result cards:** Normalized metadata cards with licensing flags and add-to-path actions

### Admin Panel
- **Layout:** Data-dense tables for cohort management
- **Tools:** Assignment interfaces, report exports, licensing dashboard

## Interaction Patterns

### Transitions & Animations
- **Hover/Focus:** 160ms cubic-bezier(0.4,0,0.2,1)
- **Modal open/close:** 240ms
- **Scheduling actions:** Subtle pulse on confirm
- **Loading:** Skeleton cards for async content, 16px inline spinner for buttons

### Interactive States
- **Hover:** Card elevation + -2px Y transform
- **Focus:** 2px focus ring (accessibility)
- **Disabled:** 50% opacity

### Loading Patterns
- Skeleton cards for content loading
- Inline spinners for action buttons

## Images

### Hero Section
Large calendar preview component showing real study blocks integrated into the left column (56% width). This is not a static image but a functional calendar widget demonstrating the platform's core scheduling capability.

### Course Cards
Course thumbnails in catalog and recommendation sections should display provider logos or course-specific imagery when available.

### Empty States
Illustrative graphics for empty goals, no scheduled study blocks, or uncompleted assessments to maintain visual interest.

## Design Principles

1. **Executive-focused clarity:** Information hierarchy optimized for scanning
2. **Calendar-first:** Visual calendar integration throughout the experience
3. **Progressive disclosure:** Complex features revealed contextually
4. **Trust & professionalism:** Enterprise-grade polish in all interactions
5. **Efficiency over decoration:** Purposeful design elements that aid task completion