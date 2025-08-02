const btnEl = document.querySelector(".btn")
const imageContainerEl = document.querySelector(".image-container")
 imageNum = 10
btnEl.addEventListener("click", function(){
  addNewImages()
})

function addNewImages(){
  for (let index = 0; index < imageNum; index++) {
    
    const newImgEl = document.createElement("img")
    newImgEl.src = `https://picsum.photos/300?random=${Math.floor(Math.random() * 2000)}`
  imageContainerEl.appendChild(newImgEl)
}
  }
    