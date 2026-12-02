import { createModal, updatePage } from "./main.js";

let habitList = [{
    title: 'Study Javascript',
    genre: 'Learning',
    duration: '2 hours',
    id: 'habit1'
},
{
    title: 'Play CODM',
    genre: 'Entertainment',
    duration: '1 hour',
    id: 'habit2'
},
{
    title: 'Watch Anime',
    genre: 'Entertainment',
    duration: '3 hours',
    id: 'habit3'
}]
export function generateList() {
const habitHTML = document.querySelector('.js-habit-list');
let html = '';
habitList.forEach((habit) => {
    html += `
        <div class="habit-window">
            <div class="icon-container">
                <img src="icons/notebook-pen.svg" />
            </div>
            <div class="habit-details">
                <span class="habit-title">${habit.title}</span>
                <span class="habit-genre">${habit.genre} &middot; ${habit.duration}</span>
            </div>
            <input class="checkmark" type="checkbox" />
            <div class="three-dots-container">
                <img class="three-dots js-three-dots" src="icons/ellipsis-vertical.svg" data-habit-id="${habit.id}"/>
                <div class="option-modal js-modal js-modal-${habit.id}">
                    <div class="delete js-delete" data-habit-id="${habit.id}">
                        <svg class="delete-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                        <span>Delete</span>
                    </div>
                    <div class="edit">
                        <svg class="edit-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil-line preview-icon"><path d="M13 21h8"/><path d="m15 5 4 4"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>
                        <span>Edit</span>
                    </div>
                </div>
            </div>
        </div>
    `
})
habitHTML.innerHTML = html

}

export function modal() {
    document.querySelectorAll('.js-three-dots')
    .forEach((threeDot) => {
    const {habitId} = threeDot.dataset
    const modal = document.querySelector(`.js-modal-${habitId}`);
    
    let timer;
    threeDot.addEventListener('click', () => {
        modal.classList.toggle('modal-display');
        clearTimeout(timer) 
        timer = setTimeout(() => {
            modal.classList.remove('modal-display')
        }, 3000)
    })
    modal.addEventListener('mouseenter', () => {
        clearTimeout(timer)
    })
    modal.addEventListener('mouseleave', () => {
        timer = setTimeout(() => {
            modal.classList.remove('modal-display')
        }, 3000)
    })
})
}

export function deleteHabit() {
    const deleteOption = document.querySelectorAll('.js-delete')

    deleteOption.forEach((deleteModal) => {
        deleteModal.addEventListener('click', () => {
            const {habitId} = deleteModal.dataset;
            console.log(habitId)
            habitList = habitList.filter((habit) => {
                if (habit.id === habitId) {
                    return false
                } else {
                    return true
                }
            })
            updatePage()
           
        })
    })
}
let habitCount = habitList.length
export function addToList() {
    const titleInput = document.querySelector('.js-title-input')
    const genreInput = document.querySelector('#genre-selection')
    const timeDuration = document.querySelector('.js-num-input')
    const durationUnit = document.querySelector('#duration-unit-selection')
    const addBtn = document.querySelector('.js-add-todo')
    
    
    addBtn.addEventListener('click', () => {
        habitList.push({
            title: titleInput.value,
            genre: genreInput.value,
            duration: `${timeDuration.value} ${durationUnit.value}`,
            id: `habit${habitCount + 1}`
        })
        habitCount = habitList.length
        console.log(habitList)
        createModal.classList.remove('modal-display')
        updatePage()
        titleInput.value = ''
        timeDuration.value = ''
        genreInput.value = 'education'
        durationUnit.value = 'minutes'
    })
    
}


