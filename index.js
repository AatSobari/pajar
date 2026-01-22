const input = document.getElementById("input");
const button = document.getElementById("button");
const ol = document.getElementById("ol");


let data = [];

function load() {
    let dataArray = localStorage.getItem("todo");
    if (dataArray) {
        data = JSON.parse(dataArray);
    }
}
function save() {
    let dataString = JSON.stringify(data);
    localStorage.setItem("todo", dataString);
}
function addElement() {
    const value = input.value.trim();
    if (!value) {
        return;
    }
    data.push(value);
    save();
    ulang();
}
function hapus(event){
  const index = event.target.dataset.index;
  if(event.target.tagName === "LI"){
    data.splice(index, 1);
  save()
  }
}
function ulang() {
    load();
    ol.innerHTML = "";
    data.forEach(function (item, index) {
      let li = document.createElement("li");
        li.textContent = item;
        li.dataset.index = index;
        ol.appendChild(li);
    });
}
button.addEventListener("click", function () {
    addElement();
    save();
});
ol.addEventListener("click", function(event){
  hapus(event);
  ulang();
  
})
ulang();
