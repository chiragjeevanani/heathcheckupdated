# Healthcare Symptom Checker Design Guidelines

## Design Approach
**System-Based Approach**: Material Design principles adapted for healthcare
- Clean, professional aesthetic building trust and credibility
- Accessibility-first design for diverse user needs during health concerns
- Consistent patterns for reduced cognitive load when users may be stressed

## Core Design Elements

### Color Palette
**Primary Colors:**
- Primary: 220 85% 25% (deep medical blue for trust and professionalism)
- Primary Light: 220 70% 45% (interactive elements)
- Success: 142 76% 36% (positive feedback, safe recommendations)
- Warning: 38 92% 50% (moderate concern alerts)
- Error: 0 84% 60% (emergency warnings, red flags)

**Dark Mode:**
- Background: 220 15% 8%
- Surface: 220 12% 12%
- Text Primary: 0 0% 95%

### Typography
- **Primary Font**: Inter (professional, highly readable)
- **Headings**: 600 weight, generous line height
- **Body**: 400 weight, optimized for health content readability
- **Medical Disclaimers**: 500 weight for emphasis

### Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Consistent rhythm promoting visual hierarchy
- Generous padding around critical health information
- Compact spacing for form elements to maintain flow

### Component Library

**Navigation:**
- Clean header with progress indicators for multi-step flow
- Breadcrumb navigation for complex questionnaire sections
- Bottom navigation for mobile with accessibility considerations

**Forms:**
- Large touch targets (minimum 44px) for symptom selection
- Autocomplete search with clear visual feedback
- Checkbox groups with clear visual states
- Severity sliders with color-coded indicators

**Data Display:**
- Card-based layout for symptom categories and results
- Confidence level indicators using progress bars
- Timeline component for symptom history
- Alert components for emergency warnings with distinct visual treatment

**Overlays:**
- Modal dialogs for medical disclaimers
- Loading states during AI analysis
- Confirmation dialogs for sensitive actions

### Specific Healthcare UX Patterns

**Emergency Alert System:**
- Red-bordered cards with warning icons for emergency symptoms
- High contrast text and backgrounds for critical information
- Prominent "Seek Emergency Care" buttons with distinct styling

**Symptom Input Flow:**
- Progressive disclosure to prevent overwhelming users
- Visual step indicators showing progress through questionnaire
- Auto-save functionality with clear visual feedback

**Results Presentation:**
- Category-based grouping rather than specific diagnoses
- Confidence indicators using subtle color coding
- Clear separation between AI suggestions and medical disclaimers

### Accessibility Considerations
- High contrast ratios (4.5:1 minimum) for all text
- Focus indicators for keyboard navigation
- Screen reader optimized labels for all interactive elements
- Large tap targets for users with motor difficulties
- Clear visual hierarchy for users scanning quickly due to health concerns

### Mobile-First Responsive Design
- Single-column layouts on mobile for easy thumb navigation
- Sticky navigation elements for multi-step forms
- Optimized text sizes for various screen sizes
- Touch-friendly symptom selection interfaces

### Visual Hierarchy Principles
- Medical disclaimers prominently displayed with distinct styling
- Emergency warnings use red color system and bold typography
- Self-care recommendations use success color with gentle styling
- Progressive information disclosure to prevent cognitive overload

This design approach prioritizes trust, clarity, and accessibility while maintaining a professional healthcare aesthetic that guides users confidently through their symptom assessment journey.