const list = document.querySelector("#starred");
const status = document.querySelector("#status");

fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Could not load repository data (${response.status})`);
    }

    return response.json();
  })
  .then((events) => {
    if (!Array.isArray(events)) {
      throw new Error("Repository data must be a list");
    }

    events.forEach((event) => {
      if (
        typeof event.name !== "string" ||
        typeof event.starred !== "string" ||
        !/^[\w.-]+\/[\w.-]+$/.test(event.name)
      ) {
        throw new Error("Repository data contains an invalid entry");
      }

      const item = document.createElement("li");
      const link = document.createElement("a");
      const date = document.createElement("time");

      link.href = `https://github.com/${event.name}`;
      link.textContent = event.name;
      date.className = "starred-date";
      date.dateTime = event.starred;
      date.textContent = `Starred ${event.starred}`;

      item.append(link, date);
      list.append(item);
    });

    status.textContent = events.length
      ? ""
      : "No starred repositories yet.";
  })
  .catch((error) => {
    console.error("Unable to display starred repositories:", error);
    status.textContent = "Could not load starred repositories. Please try again later.";
  });
