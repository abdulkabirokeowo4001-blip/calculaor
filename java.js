// //get display screen
const displayScreen = document.getElementById('screenContainer')
const secondDisplayScreen = document.getElementById('secondScreenContainer')
const signContainer = document.getElementById('showSign')

const mainScreen = document.getElementById('screen')
function displayNumber (event){
    const sign = document.getElementById('sign')

    if(sign){
        const clickedNum = event.textContent
    
        const h1 = document.createElement('span')
        h1.textContent = clickedNum
        secondDisplayScreen.appendChild(h1)
    }else{

        const clickedNum = event.textContent
    
        const h1 = document.createElement('span')
        h1.textContent = clickedNum
        displayScreen.appendChild(h1)
    }
}

function displaySign(event){
    const clickedNum = event.textContent

    signContainer.innerHTML = `<span id='sign'>${clickedNum}</span>`

}
function equalSign(){
    const firstNum = displayScreen.textContent.trim()
    const secondNum = secondDisplayScreen.textContent.trim()
    const sign = signContainer.textContent.trim()
    const ans = eval(`${Number(firstNum)}${sign}${Number(secondNum)}` )
    mainScreen.innerHTML = `<h1>${ans}</h1>`
    

}
function eraseBtn(){
mainScreen.innerHTML = `<div><div id="screenContainer"></div>
                    <div id="showSign"></div>
                     <div id="secondScreenContainer"></div></div>`

}

