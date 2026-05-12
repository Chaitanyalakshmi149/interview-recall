const form =
  document.getElementById('question-form')

const questionInput =
  document.getElementById('question')

const answerInput =
  document.getElementById('answer')

const topicInput =
  document.getElementById('topic')

const questionList =
  document.getElementById('question-list')

const searchInput =
  document.getElementById('search')

const filterTopic =
  document.getElementById('filter-topic')

let questions =
  JSON.parse(localStorage.getItem('questions'))
  || []

let editId = null

// SHOW QUESTIONS

function showQuestions(
  filteredQuestions = questions
) {

  questionList.innerHTML = ''

  filteredQuestions.forEach(item => {

    const div = document.createElement('div')

    div.classList.add('question-card')

    div.innerHTML = `
      <h3>${item.question}</h3>

      <p>${item.answer}</p>

      <p class="topic">
        ${item.topic}
      </p>

      <button
        class="edit-btn"
        onclick="editQuestion(${item.id})"
      >
        Edit
      </button>

      <button
        class="delete-btn"
        onclick="deleteQuestion(${item.id})"
      >
        Delete
      </button>
    `

    questionList.appendChild(div)
  })
}

// ADD / UPDATE QUESTION

form.addEventListener('submit', event => {

  event.preventDefault()

  if (editId) {

    questions = questions.map(item => {

      if (item.id === editId) {

        return {
          ...item,

          question:
            questionInput.value,

          answer:
            answerInput.value,

          topic:
            topicInput.value,
        }
      }

      return item
    })

    editId = null

  } else {

    const newQuestion = {
      id: Date.now(),

      question:
        questionInput.value,

      answer:
        answerInput.value,

      topic:
        topicInput.value,
    }

    questions.push(newQuestion)
  }

  saveToLocalStorage()

  showQuestions()

  form.reset()
})

// EDIT QUESTION

function editQuestion(id) {

  const questionToEdit =
    questions.find(
      item => item.id === id
    )

  questionInput.value =
    questionToEdit.question

  answerInput.value =
    questionToEdit.answer

  topicInput.value =
    questionToEdit.topic

  editId = id
}

// DELETE QUESTION

function deleteQuestion(id) {

  questions = questions.filter(
    item => item.id !== id
  )

  saveToLocalStorage()

  showQuestions()
}

// SEARCH QUESTIONS

searchInput.addEventListener('input', () => {

  const searchText =
    searchInput.value.toLowerCase()

  const filteredQuestions =
    questions.filter(item =>

      item.question
        .toLowerCase()
        .includes(searchText)
    )

  showQuestions(filteredQuestions)
})

// FILTER QUESTIONS

filterTopic.addEventListener('change', () => {

  const selectedTopic =
    filterTopic.value

  if (selectedTopic === 'All') {

    showQuestions()

    return
  }

  const filteredQuestions =
    questions.filter(item =>

      item.topic === selectedTopic
    )

  showQuestions(filteredQuestions)
})

// SAVE TO LOCAL STORAGE

function saveToLocalStorage() {

  localStorage.setItem(
    'questions',
    JSON.stringify(questions)
  )
}

// INITIAL RENDER

showQuestions()