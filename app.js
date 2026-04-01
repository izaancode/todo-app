let input = document.getElementById('input-Value')
let add = document.getElementById('btn-add')
let show = document.getElementById('show')

let data = []
let editIndex = -1

add.addEventListener('click', function () {
    if(input.value === "") return;

    if(editIndex === -1){
        data.push(input.value)  
    } else {
        data[editIndex] = input.value
        editIndex = -1
        add.innerText = "Add todo"
    }

    input.value = ""
    render()
})

function render() {
    show.innerHTML = ""

    for(let i=0; i<data.length; i++){
        if(editIndex === i){
            show.innerHTML += `
            <li>
                <input id="editInput${i}" value="${data[i]}">
                <button onclick="saveEdit(${i})">Save</button>
                <button onclick="deleteTodo(${i})">Delete</button>
            </li>`
        } else {
            show.innerHTML += `
            <li>
                ${data[i]}
                <button onclick="editTodo(${i})">Edit</button>
                <button onclick="deleteTodo(${i})">Delete</button>
            </li>`
        }
    }
}

function deleteTodo(index){
    data.splice(index,1)
    render()
}

function editTodo(index){
    editIndex = index
    render()
}

function saveEdit(index){
    let newValue = document.getElementById(`editInput${index}`).value
    if(newValue !== ""){
        data[index] = newValue
    }
    editIndex = -1
    render()
}