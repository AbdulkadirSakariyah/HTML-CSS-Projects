      
      const deleteTag = document.querySelector(".delete");
      const ulTag = document.querySelector("#tasks-list ul");


        ulTag.addEventListener("click", (event)=> {
        console.log(event);
            if(event.target.className === "delete"){
                let liTag = event.target.parentElement;
                liTag.remove();
            }
        })
        const form = document.getElementById("add-task");
        form.addEventListener("submit", (event) => {
            event.preventDefault();
    
            const taskName = document.getElementById("task-name").value;
            const liTag = document.createElement("li");
            liTag.innerHTML = `<input type="checkbox" name="task2" value="task2">
                <label for="task2">${taskName}</label><br>
                <span class="delete">delete</span>`;
            ulTag.appendChild(liTag);
            document.getElementById("task-name").value = "";
            
        })

        const searchForm = document.getElementById("find-tasks");
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const searchValue = searchForm.search.value.toLowerCase();
            const tasks = ulTag.getElementsByTagName("li");
            for (let i = 0; i < tasks.length; i++) {
                const taskLabel = tasks[i].getElementsByTagName("label")[0];
                if (taskLabel.innerHTML.toLowerCase().indexOf(searchValue) > -1) {
                    tasks[i].style.display = "";
                } else {
                    tasks[i].style.display = "none";
                }
            }
        });

