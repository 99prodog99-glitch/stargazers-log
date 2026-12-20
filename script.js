async function loadStarredRepositories() {
  const list = document.querySelector("#starred");

  if (!list) {
    console.error("The starred repositories list was not found.");
    return;
  }

  try {
    const response = await fetch("events.json");

    if (!response.ok) {
      throw new Error(`Unable to load repository data (${response.status}).`);
    }

    const events = await response.json();

    if (
      !Array.isArray(events) ||
      !events.every(
        (event) =>
          event !== null &&
          typeof event === "object" &&
          typeof event.name === "string" &&
          event.name.trim() !== "" &&
          typeof event.starred === "string" &&
          event.starred.trim() !== "",
      )
    ) {
      throw new Error("Repository data has an invalid format.");
    }

    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });
  } catch (error) {
    console.error(error);
    const message = document.createElement("li");
    message.textContent =
      "Unable to load starred repositories. Please try again later.";
    list.replaceChildren(message);
  }
}

loadStarredRepositories();
