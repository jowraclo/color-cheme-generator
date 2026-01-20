const form = document.querySelector('.color-scheme-form')
const colorsContainer = document.getElementById('colors-container')
const hexIdContainer = document.getElementById('hex-id-container')
function getColor(e) {
    e?.preventDefault()

    const data = new FormData(form)
    
    colorsContainer.innerHTML = ''
    hexIdContainer.innerHTML = ''

    fetch(`https://www.thecolorapi.com/scheme?hex=${data.get('color').replace('#', '')}&mode=${data.get('mode')}&count=5`)
        .then(response => response.json())
        .then(data => {
            console.log(data)
            for (let color of data.colors){
                const hexId = color.hex.value
                colorsContainer.innerHTML += `
                    <div class="color" style="background-color:${hexId}"></div>
                `
                hexIdContainer.innerHTML += `
                    <div class="hex-id">${hexId}</div>
                `
            }
        })
    }

getColor()

form.addEventListener('submit', getColor)