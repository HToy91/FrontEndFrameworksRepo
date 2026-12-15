# Framework Comparison Notes

Use this file to prepare the presentation comparison.

## Shared pattern
Identify one pattern that appears in React, Angular, and Vue.
- They all used component based architecture and address reuse, composition, state management, and component communication

## React implementation
How is the pattern expressed in the project starter?
- I separated responsibilities. For example, I created a ResourceList component instead of having it remain in App.jsx.

## Angular or Vue comparison
How might another framework express the same pattern differently?
- Angular Comparison
- - Angular also uses components but provides more structure. It uses inputs and outputs for component communication and services to 
share information.

- Vue Comparison

- - Vue uses reusable components, props, and events for communication. It also allows the interface to automatically update when state
changes.

## Practical consequence
Why might the implementation difference matter for a particular project, team, or organization?
- React provides flexibility, Angular provides more structure, and Vue offers a balance between simplicity and flexibility. 
- Each has advantages depending on the application's needs.

## Professional judgment
Avoid declaring one framework universally superior. Explain which context would influence the decision.
- Technologies should be chosen based on the needs of the application. That being said, I would choose React because
it already meets the application's needs. I wouldn't change it if it won't provide much benefit.
