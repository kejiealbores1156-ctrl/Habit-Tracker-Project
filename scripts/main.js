import { generateList, modal, deleteHabit, addToList, habitList } from "./list.js"

const datehtml = document.querySelector('.date')
const today = new Date()
const formattedDate = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
})

datehtml.innerHTML = formattedDate


updatePage()
export function updatePage() {
    generateList()
    modal()
    deleteHabit()
    checkListQuantity()
    localStorage.setItem('habitList', JSON.stringify(habitList))
}

const addButton = document.querySelector('.add-list-button')
const closeIcon = document.querySelector('.js-close')
export const createModal = document.querySelector('.js-modal-create')

addButton.addEventListener('click', () => {
    
    createModal.classList.add('modal-display')
})
closeIcon.addEventListener('click', () => {
    createModal.classList.remove('modal-display')
})

addToList()

export function checkListQuantity() {
    const progressMark = document.querySelector('.js-progress-mark')
    let checkedQuantity = 0;
    const progressBar = document.querySelector('.js-progress-bar');
    let progressPercent;

    document.querySelectorAll('.js-checkmark')
    .forEach((checkbox) => {
        const {habitId} = checkbox.dataset
        if (checkbox.checked) {
            checkedQuantity++;
            habitList.forEach((habit) => {
                if (habit.id === habitId) {
                    habit.checked = true
                }
            })
        }  else if (!checkbox.checked) {
            habitList.forEach((habit) => {
                if (habit.id === habitId) {
                    habit.checked = false
                }
            })
        }
    })

    progressMark.innerHTML = `${checkedQuantity} out of ${habitList.length} done`

    document.querySelectorAll('.js-checkmark')
    .forEach((checkbox) => {
        checkbox.addEventListener('click', () => {
            checkListQuantity()
        })
    })
    progressPercent = ((checkedQuantity/habitList.length) * 100).toFixed(2)
    progressBar.style.width = `${progressPercent}%`

    document.querySelector('.js-total-habit').innerHTML = habitList.length
    document.querySelector('.js-completed-today').innerHTML = checkedQuantity
    document.querySelector('.js-completion-rate').innerHTML = `${progressPercent}%`


    localStorage.setItem('habitList', JSON.stringify(habitList))
}






