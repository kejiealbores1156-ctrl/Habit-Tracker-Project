import { generateList, modal, deleteHabit, addToList } from "./list.js"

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