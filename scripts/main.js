import { generateList, modal, deleteHabit } from "./list.js"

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