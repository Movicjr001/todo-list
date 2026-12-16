const form =  document.getElementById("todoForm")
const taskInputField = document.getElementById("taskInput")
const btn = document.getElementById("btn")
const taskList = document.getElementById("taskList")
const errorText = document.getElementById("errorText")


form.addEventListener("submit" , (e)=>{
    e.preventDefault();

    const todo = taskInputField.value.trim();
    const listElement = document.createElement("li")
    listElement.style.display = "flex"
    listElement.style.alignItems = "center"
    const listTodo = document.createElement("li")
    listTodo.textContent = todo

    
    const deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete"
    const completedBtn = document.createElement("button")
    completedBtn.textContent = "Completed"
    const editBtn = document.createElement("button")
    editBtn.textContent = "Edit"


    if (todo.length < 3) {
        errorText.textContent = "Task Empty";
        errorText.classList.add("error");
    }else{
        taskList.appendChild(listElement)
        form.reset()
        listElement.appendChild(listTodo)
        listElement.appendChild(deleteBtn)
        listElement.appendChild(completedBtn)
        listElement.appendChild(editBtn)

        deleteBtn.addEventListener("click", (e)=>{
            e.preventDefault();
            taskList.removeChild(listElement)
        })

        completedBtn.addEventListener("click",(e)=>{
            e.preventDefault();
            listElement.classList.toggle("done")
            
            if (listElement.classList.contains("done")) {
                completedBtn.classList.add("completed")
            }else{
                completedBtn.classList.remove("completed")
            }
        })

        editBtn.addEventListener("click" , (e)=>{
            e.preventDefault();

            const editTodoInput = document.createElement("input")
            editTodoInput.value = todo
            const finishBtn = document.createElement("button")
            finishBtn.textContent = "finish"

            listElement.replaceChild(editTodoInput, listTodo)
            listElement.replaceChild(finishBtn, editBtn )

            finishBtn.addEventListener("click" , ()=>{
                const editedTodo = editTodoInput.value.trim()

                if (editedTodo.length < 3) {
                errorText.textContent = "Task should be more than 3 characters";
                }else{
                    listTodo.textContent = editedTodo
                    listElement.replaceChild(listTodo, editTodoInput )
                    listElement.replaceChild(editBtn, finishBtn)
                }
            })        
        })

    }
})