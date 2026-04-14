const todoCard = document.querySelector('[data-testid="test-todo-card"]');
const titleEl = document.querySelector('[data-testid="test-todo-title"]');
const descriptionEl = document.querySelector(
  '[data-testid="test-todo-description"]',
);
const priorityBadge = document.querySelector(
  '[data-testid="test-todo-priority"]',
);
const priorityIndicator = document.querySelector(
  '[data-testid="test-todo-priority-indicator"]',
);
const dueDateEl = document.querySelector('[data-testid="test-todo-due-date"]');
const timeRemaining = document.querySelector(
  '[data-testid="test-todo-time-remaining"]',
);
const overdueIndicator = document.querySelector(
  '[data-testid="test-todo-overdue-indicator"]',
);
const statusBadge = document.querySelector('[data-testid="test-todo-status"]');
const completeToggle = document.querySelector(
  '[data-testid="test-todo-complete-toggle"]',
);
const statusControl = document.querySelector(
  '[data-testid="test-todo-status-control"]',
);
const expandToggle = document.querySelector(
  '[data-testid="test-todo-expand-toggle"]',
);
const collapsibleSection = document.querySelector(
  '[data-testid="test-todo-collapsible-section"]',
);
const editButton = document.querySelector(
  '[data-testid="test-todo-edit-button"]',
);
const deleteButton = document.querySelector(
  '[data-testid="test-todo-delete-button"]',
);
const tagList = document.querySelector('[data-testid="test-todo-tags"]');

const todoState = {
  title: "HNG Frontend Stage 0 and Stage 1 task",
  description:
    "Build a clean, modern Todo / Task Card component (or a small pagecontaining one card) with interactive, stateful and app-like interactions.",
  priority: "High",
  status: "In Progress",
  dueDate: new Date("2026-04-20T17:00:00"),
  tags: ["HNG", "HNG 14", "HNG Stage 0", "HNG stage 1", "HNG Frontend"],
  isComplete: false,
  isEditing: false,
  isExpanded: true,
};

let editSnapshot = null;
let timerInterval = null;

const formatTimeRemaining = (targetDate) => {
  const diffMs = targetDate.getTime() - Date.now();
  const absMs = Math.abs(diffMs);
  const minuteMs = 60 * 1000;
  const hourMs = 60 * minuteMs;
  const dayMs = 24 * hourMs;

  if (absMs < minuteMs) {
    return diffMs >= 0 ? "Due now!" : "Overdue just now";
  }

  const weekMs = 7 * dayMs;
  const weeks = Math.floor(absMs / weekMs);
  const days = Math.floor((absMs % weekMs) / dayMs);
  const hours = Math.floor((absMs % dayMs) / hourMs);
  const minutes = Math.floor((absMs % hourMs) / minuteMs);
  const parts = [];

  if (weeks > 0) {
    parts.push(`${weeks} week${weeks === 1 ? "" : "s"}`);
  }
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

const formatDateDisplay = (date) => {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `Due ${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
};

const toDatetimeLocalValue = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const h = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  return `${y}-${m}-${d}T${h}:${min}`;
};

const statusClass = (status) => {
  const map = {
    Pending: "status-pending",
    "In Progress": "status-in-progress",
    Done: "status-done",
  };
  return map[status] || "status-pending";
};

const priorityClass = (priority) => {
  const map = {
    High: "priority-high",
    Medium: "priority-medium",
    Low: "priority-low",
  };
  return map[priority] || "priority-low";
};

const createLabeledField = (labelText, inputEl, inputId) => {
  const label = document.createElement("label");
  label.setAttribute("for", inputId);
  const span = document.createElement("span");
  span.textContent = labelText;
  label.appendChild(span);
  label.appendChild(inputEl);
  return label;
};

const renderCard = () => {
  titleEl.textContent = todoState.title;
  descriptionEl.textContent = todoState.description;

  priorityBadge.className = `badge badge-priority ${priorityClass(todoState.priority)}`;
  priorityBadge.textContent = todoState.priority;
  priorityBadge.setAttribute("aria-label", `Priority: ${todoState.priority}`);

  priorityIndicator.className = `priority-indicator ${priorityClass(todoState.priority)}`;

  todoCard.dataset.priority = todoState.priority.toLowerCase();

  const isoString = todoState.dueDate.toISOString();
  dueDateEl.textContent = formatDateDisplay(todoState.dueDate);
  dueDateEl.setAttribute("datetime", isoString);
  timeRemaining.setAttribute("datetime", isoString);

  const isOverdue =
    !todoState.isComplete && todoState.dueDate.getTime() < Date.now();

  if (todoState.isComplete) {
    timeRemaining.textContent = "Completed";
    overdueIndicator.setAttribute("hidden", "");
    todoCard.classList.remove("is-overdue");
  } else if (isOverdue) {
    timeRemaining.textContent = formatTimeRemaining(todoState.dueDate);
    overdueIndicator.removeAttribute("hidden");
    todoCard.classList.add("is-overdue");
  } else {
    timeRemaining.textContent = formatTimeRemaining(todoState.dueDate);
    overdueIndicator.setAttribute("hidden", "");
    todoCard.classList.remove("is-overdue");
  }

  statusBadge.className = `badge badge-status ${statusClass(todoState.status)}`;
  statusBadge.textContent = todoState.status;
  statusBadge.setAttribute("aria-label", `Status: ${todoState.status}`);

  completeToggle.checked = todoState.isComplete;
  statusControl.value = todoState.status;

  todoCard.classList.toggle("is-complete", todoState.isComplete);

  expandToggle.setAttribute("aria-expanded", String(todoState.isExpanded));
  collapsibleSection.classList.toggle("is-collapsed", !todoState.isExpanded);

  tagList.innerHTML = "";
  todoState.tags.forEach((tag) => {
    const li = document.createElement("li");
    li.className = "tag-chip";
    const formattedTagName = tag.toLowerCase().replace(/\s+/g, "-");
    li.dataset.testid = `test-todo-tag-${formattedTagName}`;
    li.textContent = tag;
    tagList.appendChild(li);
  });

  if (todoState.isComplete) {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  } else if (!timerInterval) {
    timerInterval = setInterval(updateTimeDisplay, 30000);
  }
};

const updateTimeDisplay = () => {
  if (todoState.isComplete) return;

  timeRemaining.textContent = formatTimeRemaining(todoState.dueDate);

  if (todoState.dueDate.getTime() < Date.now()) {
    overdueIndicator.removeAttribute("hidden");
    todoCard.classList.add("is-overdue");
  } else {
    overdueIndicator.setAttribute("hidden", "");
    todoCard.classList.remove("is-overdue");
  }
};

const enterEditMode = () => {
  todoState.isEditing = true;
  editSnapshot = {
    title: todoState.title,
    description: todoState.description,
    priority: todoState.priority,
    dueDate: new Date(todoState.dueDate.getTime()),
    tags: [...todoState.tags],
  };

  const form = document.createElement("form");
  form.dataset.testid = "test-todo-edit-form";
  form.className = "edit-form";
  form.noValidate = true;

  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.id = "edit-title";
  titleInput.dataset.testid = "test-todo-edit-title-input";
  titleInput.value = todoState.title;
  titleInput.required = true;

  const descInput = document.createElement("textarea");
  descInput.id = "edit-desc";
  descInput.dataset.testid = "test-todo-edit-description-input";
  descInput.value = todoState.description;
  descInput.required = true;

  const prioritySelect = document.createElement("select");
  prioritySelect.id = "edit-priority";
  prioritySelect.dataset.testid = "test-todo-edit-priority-select";
  ["Low", "Medium", "High"].forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    if (p === todoState.priority) opt.selected = true;
    prioritySelect.appendChild(opt);
  });
  prioritySelect.addEventListener("change", () => {
    todoState.priority = prioritySelect.value;
    renderCard();
    todoCard.classList.add("is-editing");
  });

  const dueDateInput = document.createElement("input");
  dueDateInput.type = "datetime-local";
  dueDateInput.id = "edit-due-date";
  dueDateInput.dataset.testid = "test-todo-edit-due-date-input";
  dueDateInput.value = toDatetimeLocalValue(todoState.dueDate);

  const tagsInput = document.createElement("input");
  tagsInput.type = "text";
  tagsInput.id = "edit-tags";
  tagsInput.dataset.testid = "test-todo-edit-tags-input";
  tagsInput.value = todoState.tags.join(", ");

  const actions = document.createElement("div");
  actions.className = "edit-actions";

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = "action-button";
  saveBtn.dataset.testid = "test-todo-save-button";
  saveBtn.textContent = "Save";
  saveBtn.setAttribute("aria-label", "Save task changes");
  saveBtn.addEventListener("click", () => exitEditMode(true));

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "action-button secondary";
  cancelBtn.dataset.testid = "test-todo-cancel-button";
  cancelBtn.textContent = "Cancel";
  cancelBtn.setAttribute("aria-label", "Cancel editing");
  cancelBtn.addEventListener("click", () => exitEditMode(false));

  actions.appendChild(saveBtn);
  actions.appendChild(cancelBtn);

  form.appendChild(createLabeledField("Title", titleInput, "edit-title"));
  form.appendChild(createLabeledField("Description", descInput, "edit-desc"));
  form.appendChild(
    createLabeledField("Priority", prioritySelect, "edit-priority"),
  );
  form.appendChild(
    createLabeledField("Due date", dueDateInput, "edit-due-date"),
  );
  form.appendChild(
    createLabeledField("Tags (comma-separated)", tagsInput, "edit-tags"),
  );
  form.appendChild(actions);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    exitEditMode(true);
  });

  todoCard.classList.add("is-editing");

  const cardHeader = todoCard.querySelector(".card-header");
  cardHeader.insertAdjacentElement("afterend", form);

  titleInput.focus();
};

const exitEditMode = (save) => {
  const form = todoCard.querySelector('[data-testid="test-todo-edit-form"]');

  if (save && form) {
    const titleInput = form.querySelector(
      '[data-testid="test-todo-edit-title-input"]',
    );
    const descInput = form.querySelector(
      '[data-testid="test-todo-edit-description-input"]',
    );
    const prioritySelect = form.querySelector(
      '[data-testid="test-todo-edit-priority-select"]',
    );
    const dueDateInput = form.querySelector(
      '[data-testid="test-todo-edit-due-date-input"]',
    );
    const tagsInput = form.querySelector(
      '[data-testid="test-todo-edit-tags-input"]',
    );

    todoState.title = titleInput.value.trim() || todoState.title;
    todoState.description = descInput.value.trim() || todoState.description;
    todoState.priority = prioritySelect.value;

    if (dueDateInput.value) {
      todoState.dueDate = new Date(dueDateInput.value);
    }

    todoState.tags = tagsInput.value
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    todoState.isExpanded = todoState.description.length <= 120;
  } else {
    todoState.title = editSnapshot.title;
    todoState.description = editSnapshot.description;
    todoState.priority = editSnapshot.priority;
    todoState.dueDate = editSnapshot.dueDate;
    todoState.tags = editSnapshot.tags;
  }

  if (form) form.remove();
  todoCard.classList.remove("is-editing");
  todoState.isEditing = false;
  editSnapshot = null;

  renderCard();
  editButton.focus();
};

completeToggle.addEventListener("change", () => {
  if (completeToggle.checked) {
    todoState.isComplete = true;
    todoState.status = "Done";
  } else {
    todoState.isComplete = false;
    todoState.status = "Pending";
  }
  renderCard();
});

statusControl.addEventListener("change", () => {
  const newStatus = statusControl.value;
  todoState.status = newStatus;
  todoState.isComplete = newStatus === "Done";
  renderCard();
});

expandToggle.addEventListener("click", () => {
  todoState.isExpanded = !todoState.isExpanded;
  renderCard();
});

editButton.addEventListener("click", enterEditMode);

deleteButton.addEventListener("click", (event) => {
  const buttonName = event.currentTarget.textContent.trim();
  alert(`${buttonName} was clicked!`);
});

if (todoState.description.length > 120) {
  todoState.isExpanded = false;
}

renderCard();
