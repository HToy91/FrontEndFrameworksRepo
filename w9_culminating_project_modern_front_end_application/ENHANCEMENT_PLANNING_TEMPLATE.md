# Enhancement Planning Template

## Application need
What user, business, technical, maintenance, or organizational need will be addressed?
- The original application was functional, but there were several areas that could be improved. Users could save the same resource 
- multiple times, could not remove saved resources, and were limited to searching by title or category. There were also opportunities to 
- improve code organization, styling, and accessibility.

## Selected enhancements
List the focused improvements you plan to complete.
- Reformatted the source code to improve readability.
- Prevented users from saving duplicate resources.
- Added the ability to remove saved resources.
- Expanded search functionality to include resource descriptions.
- Added filtering by difficulty level.
- Created a ResourceList component to improve separation of responsibilities.
- Centralized button styling and added reusable CSS variables.
- Improved the visibility of status messages and accessibility of Remove buttons.

## Pattern
What enduring pattern is involved?
- Reuse, Composition, Centralization, Coordination, Ownership, Professional Judgement

## Implementation
How will the pattern be expressed in the application?
- Duplicate resources were prevented by checking resource IDs before updating the saved resources array. Removal functionality was implemented using the filter method.
- Search functionality was expanded to include descriptions, and additional state was created to manage the selected difficulty level.
- A ResourceList component was created to separate the responsibility of displaying resources from managing application state.
- CSS variables and shared button styles were used to improve consistency. Accessibility was improved by adding descriptive labels to 
Remove buttons and maintaining visible keyboard focus.

## Technology
What framework, language, styling system, or tool supports the implementation?
- React, JavaScript, HTML and JSX, CSS, VITE

## Expected benefit
What should become better?
- These improvements make the application easier to use, maintain, and expand. Users have more control over their saved resources and can find resources more easily. Developers can also make future changes without having to modify as much unrelated code.

## Expected consequence
What dependency, cost, limitation, or future need may result?
- Adding functionality introduced additional state, validation logic, event handlers, and component communication that must be maintained.
- Creating another component improved organization but also introduced another layer of prop passing. As the application continues to 
grow, additional decisions may need to be made regarding state management and component responsibilities.

## Verification plan
How will the result be tested and reviewed?
- Each enhancement was manually tested to ensure that it worked without affecting the original functionality. Testing included saving and 
removing resources, duplicate prevention, searching, difficulty filtering, keyboard navigation, and responsive layouts.
