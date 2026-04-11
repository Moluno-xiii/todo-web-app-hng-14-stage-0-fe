const todoCard = document.querySelector('[data-testid="test-todo-card"]');
const completeToggle = document.querySelector(
  '[data-testid="test-todo-complete-toggle"]',
);
const statusBadge = document.querySelector('[data-testid="test-todo-status"]');
const timeRemaining = document.querySelector(
  '[data-testid="test-todo-time-remaining"]',
);
const editButton = document.querySelector(
  '[data-testid="test-todo-edit-button"]',
);
const deleteButton = document.querySelector(
  '[data-testid="test-todo-delete-button"]',
);

const dueDate = new Date("2026-04-20T17:00:00");

const formatTimeRemaining = (targetDate) => {
  const diffMs = targetDate.getTime() - Date.now();
  const absMs = Math.abs(diffMs);
  const minuteMs = 60 * 1000;
  const hourMs = 60 * minuteMs;
  const dayMs = 24 * hourMs;

  if (absMs < minuteMs) {
    return diffMs >= 0 ? "Due now!" : "Overdue just now";
  }

  const days = Math.floor(absMs / dayMs);
  const hours = Math.floor((absMs % dayMs) / hourMs);
  const minutes = Math.floor((absMs % hourMs) / minuteMs);
  const parts = [];

  if (days > 0) {
    parts.push(`${days} day${days === 1 ? "" : "s"}`);
  }

  if (hours > 0) {
    parts.push(`${hours} hour${hours === 1 ? "" : "s"}`);
  }

  if (minutes > 0) {
    parts.push(`${minutes} minute${minutes === 1 ? "" : "s"}`);
  }

  const formattedDuration =
    parts.length === 1
      ? parts[0]
      : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;

  return diffMs >= 0
    ? `Due in ${formattedDuration}`
    : `Overdue by ${formattedDuration}`;
};

const showButtonPrompt = (event) => {
  const buttonName = event.currentTarget.textContent.trim();
  alert(`${buttonName} was clicked!`);
};

const updateTimeRemaining = () => {
  timeRemaining.textContent = formatTimeRemaining(dueDate);
};

const updateTaskState = () => {
  const isComplete = completeToggle.checked;
  const statusText = isComplete ? "Done" : "In Progress";

  todoCard.classList.toggle("is-complete", isComplete);
  statusBadge.classList.toggle("status-in-progress", !isComplete);
  statusBadge.classList.toggle("status-done", isComplete);
  statusBadge.textContent = statusText;
  statusBadge.setAttribute("aria-label", `Status: ${statusText}`);
};

completeToggle.addEventListener("change", updateTaskState);
editButton.addEventListener("click", showButtonPrompt);
deleteButton.addEventListener("click", showButtonPrompt);

updateTimeRemaining();
updateTaskState();

setInterval(updateTimeRemaining, 30000);
