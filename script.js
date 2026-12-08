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
  resultsSection.scrollIntoView({ behavior: "smooth" });
  resultsSection.focus({ preventScroll: true });
}

function goToForm() {
  document.getElementById("record").scrollIntoView({ behavior: "smooth" });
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
