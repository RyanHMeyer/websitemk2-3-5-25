const stats = document.getElementById("stats");
const list = document.getElementById("thoughts-list");

function addItem(thought) {
  const item = document.createElement("li");
  const title = document.createElement("h3");
  const message = document.createElement("p");
  const date = document.createElement("small");

  //input val
  title.textContent = `${thought.name}: ${thought.rating}/10`;
  message.textContent = thought.message;
  date.textContent = new Date(thought.created_at).toLocaleDateString();

  item.append(title, message, date);
  list.append(item);
}

async function loadThoughts() {
  try {
    const statsResponse = await fetch("/api/thoughts/stats");
    const thoughtsResponse = await fetch("/api/thoughts");
    if (!statsResponse.ok || !thoughtsResponse.ok) {
      throw new Error("The server could not send the answers");
    }
    const { count, average } = await statsResponse.json();
    const thoughts = await thoughtsResponse.json();

    if (count === 0) {
      stats.textContent = "nobody said anything :(";
      return;
    }
    stats.textContent = `average rating: ${average}/bajillion (answers: ${count})`;
    thoughts.forEach(addItem);
  } catch (error) {
    stats.textContent = "Could not load the thoughts.";
  }
}

loadThoughts();
