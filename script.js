
const Api_Container = document.querySelector(".container_Api")

const createTask = (title) => {

    const taskTemplate = ` <tr>
    <td>Переписать проект на Vue 4-api</td>
    <td>${title}</td>
    <td>21.10.21</td>
    <td>14:31</td>
    <td class="status green">выполнено</td>
 </tr>`

 return taskTemplate
}


fetch('https://jsonplaceholder.typicode.com/todos')
      .then(res => res.json())
      .then(data => {
        const dates = data.slice(0, 10) 
         
        for (const dtt of dates) {
            Api_Container.insertAdjacentHTML("beforeend", createTask(dtt.title))
        }
    })
// --------------------------------------------------------
   

const itmContainer = document.querySelector(".DashboardGrid")

const createItem = (title) => {

    const itm = `<div class="itm">
    <h2 class="txt1">
        Переписать проект на Vue 4
    </h2>

    <p class="txt2">
        ${title}
    </p>


    <div class="time">
        <p class="txt3">
            21.10.21
        </p>

        <p class="txt4">
            14:31
        </p>
    </div>

    <p class="txt5">
        В прогрессе
    </p>
</div>`

return itm
}

fetch('https://jsonplaceholder.typicode.com/todos')
      .then(res => res.json())
      .then(data => {
       const date = data.slice(0, 10) 

       for (const item of date) {
        itmContainer.insertAdjacentHTML("beforeend", createItem(item.title))
       }
        
      })

    
    
