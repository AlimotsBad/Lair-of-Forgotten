

document.querySelector('button').onclick = myClick;

function myClick(){ 
    let newText = document.querySelector('#inputText').value;
    console.log(newText);
    let mainText = document.querySelector('.text');
    mainText.append(newText);
    
};

