const login = document.querySelector("#login")
const popup = document.querySelector("#popup")
const x = document.querySelector("#bagla")
login.addEventListener("click",()=>{
    popup.classList.remove("gizli")
})
x.addEventListener("click",()=>{
    popup.classList.add("gizli")
})
