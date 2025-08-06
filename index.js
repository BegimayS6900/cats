setInterval(() => {
    fetch("https://api.thecatapi.com/v1/images/search")
.then(res => res.json())
.then(cat =>{console.log(cat);
    const img = document.createElement("img")
    img.src = cat[0].url
    img.style.width = "250px";
    img.style.height = "250px"
    const body = document.querySelector("body")
    body.appendChild(img)
})
}, 3000);

