const featuredCardClass = "ring-2 ring-amber-400 bg-amber-50";
const featuredCard = document.querySelector('[data-featured="true"]');

featuredCard.classList.remove("bg-white")
featuredCard.classList.add(...featuredCardClass.split(" "));

// TODO: Apply the complete featuredCardClass string.
// TODO: Add responsive utility classes to the grid.
// TODO: Add visible hover and focus-visible states.
