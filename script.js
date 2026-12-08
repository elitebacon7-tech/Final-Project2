const dreamForm = document.getElementById("dream-form");
const titleInput = document.getElementById("dream-title");
const dateInput = document.getElementById("dream-date");
const descriptionInput = document.getElementById("dream-description");
const emotionInputs = document.querySelectorAll('input[name="emotion"]');
const titleError = document.getElementById("title-error");
const descriptionError = document.getElementById("description-error");
const emotionError = document.getElementById("emotion-error");
const formModeText = document.getElementById("form-mode-text");
const cancelEditButton = document.getElementById("cancel-edit-button");

const resultsSection = document.getElementById("results");
const resultSummary = document.getElementById("result-summary");
const resultDescription = document.getElementById("result-description");
const resultSymbols = document.getElementById("result-symbols");
const resultMeanings = document.getElementById("result-meanings");
const resultReflection = document.getElementById("result-reflection");
const resultQuestions = document.getElementById("result-questions");
const saveButton = document.getElementById("save-button");
const editEntryButton = document.getElementById("edit-entry-button");
const toast = document.getElementById("toast");

let currentDream = null;
let currentIsSaved = false;
let editingId = null;
let toastTimer = null;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function getTodayString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return today.getFullYear() + "-" + month + "-" + day;
}

function formatDate(dateString) {
  if (!dateString) {
    return "No date";
  }
  const parts = dateString.split("-");
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function getSelectedEmotion() {
  const checked = document.querySelector('input[name="emotion"]:checked');
  return checked ? checked.value : "";
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

function joinWithAnd(items) {
  if (items.length === 1) {
    return items[0];
  }
  return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
}

function scrollToElement(element) {
  element.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

function setFieldError(field, errorElement, message) {
  errorElement.textContent = message;
  if (message) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.removeAttribute("aria-invalid");
  }
}

function validateForm() {
  let firstProblem = null;

  if (titleInput.value.trim() === "") {
    setFieldError(titleInput, titleError, "Please give your dream a title.");
    firstProblem = firstProblem || titleInput;
  } else {
    setFieldError(titleInput, titleError, "");
  }

  if (descriptionInput.value.trim() === "") {
    setFieldError(descriptionInput, descriptionError, "Please describe what happened in your dream.");
    firstProblem = firstProblem || descriptionInput;
  } else {
    setFieldError(descriptionInput, descriptionError, "");
  }

  if (getSelectedEmotion() === "") {
    emotionError.textContent = "Please choose how the dream made you feel.";
    firstProblem = firstProblem || emotionInputs[0];
  } else {
    emotionError.textContent = "";
  }

  if (firstProblem) {
    firstProblem.focus();
    return false;
  }
  return true;
}

function containsWord(text, keyword) {
  const pattern = new RegExp("\\b" + keyword + "\\b");
  return pattern.test(text);
}

function analyzeDream(description) {
  const text = description.toLowerCase();
  const matches = [];

  for (const symbol of dreamSymbols) {
    for (const keyword of symbol.keywords) {
      if (containsWord(text, keyword)) {
        matches.push({ symbol: symbol, matchedWord: keyword });
        break;
      }
    }
  }

  return matches;
}

function generateInterpretation(matches, emotion) {
  const emotionInfo = emotionReflections[emotion];

  const meanings = matches.map(function (match) {
    let emotionNote = "";
    if (match.symbol.emotionNotes && match.symbol.emotionNotes[emotion]) {
      emotionNote = match.symbol.emotionNotes[emotion];
    }
    return {
      symbol: match.symbol.name,
      matchedWord: match.matchedWord,
      meaning: match.symbol.interpretation,
      emotionNote: emotionNote
    };
  });

  const reflection = [emotionInfo.text];
  if (matches.length > 0) {
    const names = matches.map(function (match) { return match.symbol.name.toLowerCase(); });
    reflection.push("You might reflect on how feeling " + emotion.toLowerCase() +
      " shaped your experience of " + joinWithAnd(names) + ".");
  } else {
    reflection.push(noSymbolsMessage);
  }

  const questions = matches.map(function (match) { return match.symbol.question; });
  questions.push(emotionInfo.question);
  for (const question of generalQuestions) {
    questions.push(question);
  }

  return { meanings: meanings, reflection: reflection, questions: questions };
}

function buildDreamFromForm() {
  const description = descriptionInput.value.trim();
  const emotion = getSelectedEmotion();
  const matches = analyzeDream(description);
  const interpretation = generateInterpretation(matches, emotion);
  const now = new Date().toISOString();

  return {
    id: editingId || "dream-" + Date.now(),
    title: titleInput.value.trim(),
    date: dateInput.value || getTodayString(),
    description: description,
    emotion: emotion,
    symbols: matches.map(function (match) { return match.symbol.name; }),
    interpretation: interpretation.meanings.map(function (item) {
      return { symbol: item.symbol, meaning: item.meaning };
    }),
    createdAt: now,
    updatedAt: now
  };
}

function addSummaryLine(label, value) {
  const line = createElement("p");
  line.append(createElement("strong", "", label + ": "), value);
  resultSummary.append(line);
}

function showDream(dream, isSaved) {
  currentDream = dream;
  currentIsSaved = isSaved;

  const matches = analyzeDream(dream.description);
  const interpretation = generateInterpretation(matches, dream.emotion);

  resultSummary.replaceChildren();
  addSummaryLine("Title", dream.title);
  addSummaryLine("Date", formatDate(dream.date));
  addSummaryLine("Feeling", dream.emotion);
  addSummaryLine("Symbols found", String(matches.length));

  resultDescription.textContent = dream.description;

  resultSymbols.replaceChildren();
  if (matches.length === 0) {
    resultSymbols.append(createElement("li", "hint", "No symbols from the library appeared in this dream."));
  }
  for (const item of interpretation.meanings) {
    resultSymbols.append(createElement("li", "tag", item.symbol));
  }

  resultMeanings.replaceChildren();
  if (matches.length === 0) {
    resultMeanings.append(createElement("p", "", noSymbolsMessage));
  }
  for (const item of interpretation.meanings) {
    const card = createElement("article", "meaning-card");
    card.append(createElement("h4", "", item.symbol));
    card.append(createElement("p", "found-word", 'Recognised from the word "' + item.matchedWord + '"'));
    card.append(createElement("p", "", item.meaning));
    if (item.emotionNote) {
      card.append(createElement("p", "", item.emotionNote));
    }
    resultMeanings.append(card);
  }

  resultReflection.replaceChildren();
  for (const paragraph of interpretation.reflection) {
    resultReflection.append(createElement("p", "", paragraph));
  }

  resultQuestions.replaceChildren();
  for (const question of interpretation.questions) {
    resultQuestions.append(createElement("li", "", question));
  }

  if (isSaved) {
    saveButton.classList.add("hidden");
    editEntryButton.textContent = "Edit This Dream";
  } else {
    saveButton.classList.remove("hidden");
    saveButton.textContent = editingId ? "Save Changes" : "Save Dream";
    editEntryButton.textContent = "Change My Entry";
  }

  resultsSection.classList.remove("hidden");
  scrollToElement(resultsSection);
  resultsSection.focus({ preventScroll: true });
}

function goToForm() {
  scrollToElement(document.getElementById("record"));
  titleInput.focus({ preventScroll: true });
}

dreamForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (validateForm()) {
    showDream(buildDreamFromForm(), false);
    showToast("Your dream reflection is ready.");
  }
});

titleInput.addEventListener("input", function () {
  if (titleInput.value.trim() !== "") {
    setFieldError(titleInput, titleError, "");
  }
});

descriptionInput.addEventListener("input", function () {
  if (descriptionInput.value.trim() !== "") {
    setFieldError(descriptionInput, descriptionError, "");
  }
});

for (const input of emotionInputs) {
  input.addEventListener("change", function () {
    emotionError.textContent = "";
  });
}

editEntryButton.addEventListener("click", function () {
  if (currentIsSaved) {
    startEditing(currentDream.id);
  } else {
    goToForm();
  }
});

dateInput.value = getTodayString();
Part 2 of 2 goes directly below Part 1, in the same script.js file.

const dreamList = document.getElementById("dream-list");
const searchInput = document.getElementById("search-input");
const emotionFilter = document.getElementById("emotion-filter");
const journalCount = document.getElementById("journal-count");
const patternStats = document.getElementById("pattern-stats");
const symbolChart = document.getElementById("symbol-chart");
const chartTitle = document.getElementById("chart-title");
const deleteDialog = document.getElementById("delete-dialog");
const deleteDialogText = document.getElementById("delete-dialog-text");
const confirmDeleteButton = document.getElementById("confirm-delete-button");
const cancelDeleteButton = document.getElementById("cancel-delete-button");
const exportButton = document.getElementById("export-button");
const importButton = document.getElementById("import-button");
const importInput = document.getElementById("import-input");
const journalSection = document.getElementById("journal");
const journalHeading = document.getElementById("journal-heading");

const STORAGE_KEY = "dreamscape-dreams";
let dreamToDelete = null;

function isValidDream(item) {
  return item !== null &&
    typeof item === "object" &&
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    typeof item.description === "string" &&
    typeof emotionReflections[item.emotion] === "object";
}

function loadDreams() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return [];
  }
  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(isValidDream).map(function (dream) {
      if (!Array.isArray(dream.symbols)) {
        dream.symbols = [];
      }
      return dream;
    });
  } catch (error) {
    return [];
  }
}

function saveAllDreams(dreams) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dreams));
}

function saveDream(dream) {
  const dreams = loadDreams();
  const index = dreams.findIndex(function (item) { return item.id === dream.id; });

  if (index === -1) {
    dreams.push(dream);
  } else {
    dream.createdAt = dreams[index].createdAt;
    dreams[index] = dream;
  }

  saveAllDreams(dreams);
}

function deleteDream(id) {
  const remaining = loadDreams().filter(function (dream) { return dream.id !== id; });
  saveAllDreams(remaining);
}

function sortNewestFirst(dreams) {
  return dreams.sort(function (a, b) {
    if (a.date !== b.date) {
      return a.date < b.date ? 1 : -1;
    }
    return a.createdAt < b.createdAt ? 1 : -1;
  });
}

function filterDreams(searchTerm, emotion) {
  const term = searchTerm.trim().toLowerCase();
  return loadDreams().filter(function (dream) {
    const text = (dream.title + " " + dream.description).toLowerCase();
    const matchesSearch = text.includes(term);
    const matchesEmotion = emotion === "All" || dream.emotion === emotion;
    return matchesSearch && matchesEmotion;
  });
}

function renderDreamArchive() {
  const allDreams = loadDreams();
  const visibleDreams = sortNewestFirst(filterDreams(searchInput.value, emotionFilter.value));

  dreamList.replaceChildren();

  if (allDreams.length === 0) {
    const empty = createElement("li", "empty-state");
    empty.append(createElement("p", "", "Your dream journal is waiting for its first story."));
    const link = createElement("a", "btn btn-primary", "Record a Dream");
    link.href = "#record";
    empty.append(link);
    dreamList.append(empty);
    journalCount.textContent = "";
  } else if (visibleDreams.length === 0) {
    dreamList.append(createElement("li", "empty-state", "No dreams match your search or filter."));
    journalCount.textContent = "0 of " + allDreams.length + " dreams shown.";
  } else {
    journalCount.textContent = visibleDreams.length + " of " + allDreams.length + " dreams shown.";
  }

  for (const dream of visibleDreams) {
    dreamList.append(createDreamCard(dream));
  }

  renderPatterns(allDreams);
}

function makeButton(text, className, label, onClick) {
  const button = createElement("button", className, text);
  button.type = "button";
  if (label) {
    button.setAttribute("aria-label", label);
  }
  button.addEventListener("click", function (event) {
    event.stopPropagation();
    onClick();
  });
  return button;
}

function createDreamCard(dream) {
  const card = createElement("li", "dream-card");

  const heading = createElement("h3");
  heading.append(makeButton(dream.title, "card-title-button", "", function () {
    showDream(dream, true);
  }));
  card.append(heading);

  card.append(createElement("p", "dream-meta", formatDate(dream.date) + " · Felt " + dream.emotion.toLowerCase()));

  let preview = dream.description;
  if (preview.length > 140) {
    preview = preview.slice(0, 140).trim() + "...";
  }
  card.append(createElement("p", "dream-excerpt", preview));

  if (dream.symbols.length > 0) {
    const tags = createElement("ul", "tag-list");
    tags.setAttribute("aria-label", "Symbols");
    for (const name of dream.symbols) {
      tags.append(createElement("li", "tag", name));
    }
    card.append(tags);
  }

  const actions = createElement("div", "card-actions");
  actions.append(makeButton("Edit", "btn btn-ghost btn-small", "Edit " + dream.title, function () {
    startEditing(dream.id);
  }));
  actions.append(makeButton("Delete", "btn btn-ghost btn-small", "Delete " + dream.title, function () {
    askToDelete(dream);
  }));
  card.append(actions);

  card.addEventListener("click", function () {
    showDream(dream, true);
  });

  return card;
}

function goToJournal() {
  scrollToElement(journalSection);
  journalHeading.focus({ preventScroll: true });
}

function startEditing(id) {
  const dream = loadDreams().find(function (item) { return item.id === id; });
  if (!dream) {
    return;
  }

  editingId = id;
  titleInput.value = dream.title;
  dateInput.value = dream.date;
  descriptionInput.value = dream.description;
  for (const input of emotionInputs) {
    input.checked = input.value === dream.emotion;
  }

  formModeText.textContent = 'Editing "' + dream.title + '". Click Explore My Dream to update its reflection, then save your changes.';
  cancelEditButton.classList.remove("hidden");
  resultsSection.classList.add("hidden");
  goToForm();
}

function resetForm() {
  dreamForm.reset();
  dateInput.value = getTodayString();
  editingId = null;
  currentDream = null;
  currentIsSaved = false;
  setFieldError(titleInput, titleError, "");
  setFieldError(descriptionInput, descriptionError, "");
  emotionError.textContent = "";
  formModeText.textContent = "Describe your dream in as much detail as you remember. Fields marked with * are required.";
  cancelEditButton.classList.add("hidden");
}

function askToDelete(dream) {
  dreamToDelete = dream.id;
  deleteDialogText.textContent = '"' + dream.title + '" will be permanently removed from your journal.';
  deleteDialog.showModal();
}

function confirmDelete() {
  deleteDream(dreamToDelete);

  if (editingId === dreamToDelete) {
    resetForm();
  }
  if (currentDream && currentDream.id === dreamToDelete) {
    resultsSection.classList.add("hidden");
    currentDream = null;
  }

  dreamToDelete = null;
  deleteDialog.close();
  renderDreamArchive();
  goToJournal();
  showToast("Dream deleted.");
}

function countValues(values) {
  const counts = {};
  for (const value of values) {
    counts[value] = (counts[value] || 0) + 1;
  }
  return counts;
}

function sortByCount(counts) {
  return Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
}

function addStat(number, label) {
  const item = createElement("li");
  item.append(createElement("strong", "", number), label);
  patternStats.append(item);
}

function renderPatterns(dreams) {
  patternStats.replaceChildren();
  symbolChart.replaceChildren();

  if (dreams.length === 0) {
    addStat("0", "dreams recorded so far. Patterns will appear as your journal grows.");
    chartTitle.classList.add("hidden");
    return;
  }

  const emotionCounts = countValues(dreams.map(function (dream) { return dream.emotion; }));
  const topEmotion = sortByCount(emotionCounts)[0];

  let allSymbols = [];
  for (const dream of dreams) {
    allSymbols = allSymbols.concat(dream.symbols);
  }
  const symbolCounts = countValues(allSymbols);
  const symbolsByCount = sortByCount(symbolCounts);

  const thisMonth = getTodayString().slice(0, 7);
  const monthCount = dreams.filter(function (dream) { return dream.date.slice(0, 7) === thisMonth; }).length;

  addStat(String(dreams.length), dreams.length === 1 ? "dream recorded" : "dreams recorded");
  addStat(topEmotion, "is your most frequently selected emotion");
  if (symbolsByCount.length > 0) {
    const topSymbol = symbolsByCount[0];
    addStat(topSymbol, "appears in " + symbolCounts[topSymbol] + " of your dreams");
  } else {
    addStat("None yet", "no symbols recognised so far");
  }
  addStat(String(monthCount), monthCount === 1 ? "dream recorded this month" : "dreams recorded this month");

  if (symbolsByCount.length === 0) {
    chartTitle.classList.add("hidden");
    return;
  }
  chartTitle.classList.remove("hidden");

  const highest = symbolCounts[symbolsByCount[0]];
  for (const name of symbolsByCount.slice(0, 8)) {
    const row = createElement("li", "bar-row");
    row.append(createElement("span", "", name));
    const track = createElement("span", "bar-track");
    track.setAttribute("aria-hidden", "true");
    const fill = createElement("span", "bar-fill");
    fill.style.display = "block";
    fill.style.width = (symbolCounts[name] / highest) * 100 + "%";
    track.append(fill);
    row.append(track);
    row.append(createElement("span", "", String(symbolCounts[name])));
    symbolChart.append(row);
  }
}

function exportJournal() {
  const dreams = loadDreams();
  if (dreams.length === 0) {
    showToast("There are no dreams to export yet.");
    return;
  }
  const file = new Blob([JSON.stringify(dreams, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "dreamscape-journal.json";
  link.click();
  URL.revokeObjectURL(link.href);
  showToast("Journal exported.");
}

function importJournal(file) {
  const reader = new FileReader();

  reader.addEventListener("load", function () {
    try {
      const imported = JSON.parse(reader.result);
      if (!Array.isArray(imported)) {
        throw new Error("Not a list of dreams");
      }

      const dreams = loadDreams();
      const existingIds = dreams.map(function (dream) { return dream.id; });
      let added = 0;

      for (const item of imported) {
        if (isValidDream(item) && !existingIds.includes(item.id)) {
          item.symbols = analyzeDream(item.description).map(function (match) { return match.symbol.name; });
          dreams.push(item);
          existingIds.push(item.id);
          added = added + 1;
        }
      }

      saveAllDreams(dreams);
      renderDreamArchive();
      showToast(added === 1 ? "1 dream imported." : added + " dreams imported.");
    } catch (error) {
      showToast("That file could not be read as a Dreamscape journal.");
    }
  });

  reader.readAsText(file);
}

saveButton.addEventListener("click", function () {
  if (!currentDream) {
    return;
  }
  const wasEditing = editingId !== null;
  saveDream(currentDream);
  resetForm();
  resultsSection.classList.add("hidden");
  renderDreamArchive();
  goToJournal();
  showToast(wasEditing ? "Your changes have been saved." : "Dream saved to your journal.");
});

cancelEditButton.addEventListener("click", function () {
  resetForm();
  resultsSection.classList.add("hidden");
  titleInput.focus();
});

searchInput.addEventListener("input", renderDreamArchive);
emotionFilter.addEventListener("change", renderDreamArchive);

confirmDeleteButton.addEventListener("click", confirmDelete);
cancelDeleteButton.addEventListener("click", function () {
  dreamToDelete = null;
  deleteDialog.close();
});

exportButton.addEventListener("click", exportJournal);
importButton.addEventListener("click", function () {
  importInput.click();
});
importInput.addEventListener("change", function () {
  if (importInput.files.length > 0) {
    importJournal(importInput.files[0]);
  }
  importInput.value = "";
});

renderDreamArchive();
