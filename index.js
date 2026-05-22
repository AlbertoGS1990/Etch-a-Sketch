const container = document.querySelector('#container');

function renderGrid(lado){
    for(let i=0; i<lado; i++){
    const squareContainer = document.createElement('div');
    squareContainer.classList.add('square-container');
    container.appendChild(squareContainer);

    for(let j=0; j<lado; j++){
        const square = document.createElement('div');
        square.classList.add('square');
        squareContainer.appendChild(square);
        square.style.setProperty('--lado', lado);
        }
    }
}

function getRandomColor(){
    const red = Math.floor(Math.random()*256)
    const green = Math.floor(Math.random()*255)
    const blue = Math.floor(Math.random()*255)
    return `rgb(${red}, ${green}, ${blue})`
}

document.querySelector('#size').addEventListener('click', ()=>{
    let lado = parseInt(prompt('Introduce el tamaño del lado de la cuadrícula'))
    if (lado > 100) lado = 100;
    else if (isNaN(lado)){
         lado = 16;
    }
    container.innerHTML = '';
    renderGrid(parseInt(lado));
})

container.addEventListener('mouseover', (e) => {
    if (e.target.classList.contains('square')) {
        e.target.style.backgroundColor = getRandomColor();
    }
});

renderGrid(16)