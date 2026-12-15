import { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import SearchPanel from "./components/SearchPanel.jsx";
import ResourceList from "./components/ResourceList.jsx";
import SavedSummary from "./components/SavedSummary.jsx";
import { resources } from "./data/resources.js";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [savedResources, setSavedResources] = useState([]);
  const [statusMessage, setStatusMessage] = useState("Application ready.");

  const filteredResources = useMemo(() => {
    const normalizedTerm = searchTerm.trim().toLowerCase();

    return resources.filter((resource) => {
      const matchesSearch =
          `${resource.title} ${resource.category} ${resource.description}`
              .toLowerCase()
              .includes(normalizedTerm);

      const matchesLevel =
          selectedLevel === "All" ||
          resource.level === selectedLevel;

      return matchesSearch && matchesLevel;
    });
  }, [searchTerm, selectedLevel]);

  function saveResource(resource) {
    // Intentional improvement opportunity:
    // The same resource can currently be saved more than once.
    const savedResource = savedResources.some(
        (r) => r.id === resource.id
    )

    if (savedResource) {
      setStatusMessage(`${resource.title} is already saved`);
      return;
    }
    setSavedResources([...savedResources, resource]);
    setStatusMessage(`${resource.title} was saved.`);
  }

  // Added function to remove Resource from saved list
  function removeResource(resource) {
    setSavedResources((previousResources) =>
        previousResources.filter((r) => r.id !== resource.id)
    );
    setStatusMessage(`${resource.title} was removed`);
  }

  return (
    <>
      <Header />

      <main className="app-layout">
        <section className="content-column">
          <SearchPanel
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedLevel={selectedLevel}
              onLevelChange={setSelectedLevel}
          />

          <p className="status-message" aria-live="polite">
            {statusMessage}
          </p>

          <ResourceList
              resources={filteredResources}
              onSave={saveResource}
          />
        </section>

        <SavedSummary savedResources={savedResources} onRemove={removeResource} />
      </main>


    </>
  );
}
