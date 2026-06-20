const createBtn = document.querySelector('#add');
const formDiv = document.querySelector('.form');
const closeBtn = document.querySelector('#close');
const taskDiv = document.querySelector('.task');
const form = document.querySelector("form");


const taskarr=JSON.parse(localStorage.getItem("task")) || [];

let updateIndex=null;

let ui = () =>{
    taskDiv.innerHTML="";
    taskarr.forEach((elem,index) => {
        taskDiv.innerHTML += `<div class="work">
              <div class="text">
                <h3>'${elem.title}'</h3>
                <p>'${elem.discription}'</p>
                
              </div>
              
              <div class="btn">
                <button onclick="comp(this)"><i class="ri-check-fill"></i></button>
                <button onclick="update('${elem.title}')"><i class="ri-edit-box-line"></i></button>
                <button onclick="deletetask(${index})" id="delete"><i class="ri-delete-bin-6-line"></i></button>
              </div>`
    });
};

ui();


createBtn.addEventListener("click", () => {
  formDiv.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  formDiv.style.display = "none";
});



form.addEventListener('submit', (e)=>{
    e.preventDefault();

    let title = event.target[0].value;
    let discription = event.target[1].value;


    if(title.trim()==="" || discription.trim()==="")
    {
        alert("please fill all the fields");
        return;
    }

    let obj={
        title,
        discription,
    };

    if (updateIndex !== null){
        taskarr[updateIndex]=obj;
        updateIndex=null;
        localStorage.setItem("task",JSON.stringify(taskarr));
     } else{
        taskarr.push(obj);
         localStorage.setItem("task",JSON.stringify(taskarr));
     }

     ui();

     form.reset();

     formDiv.style.display='none';
    

})

const update = (titles)=>{
   formDiv.style.display="flex";
   let task = taskarr.find((e)=>e.taskname===titles);
   updateIndex = taskarr.findIndex((e)=>e.taskname===titles);

   form[0].value=task.title;
   form[1].value=task.discription;
}






const deletetask = (index) => {
  taskarr.splice(index, 1);
  localStorage.setItem("task", JSON.stringify(taskarr));

  ui();
};




function comp(btn) {
    btn.classList.toggle("completed");
}