let span = document.getElementById('span');
// increasefontsize function
function increasefontsize(){
    let currentSize = window.getComputedStyle(span).fontSize;
    // remove px 
    currentSize = parseInt(currentSize);
    // increase size
    let appliedSize = currentSize + 2;
    // add px by concatenation 
    appliedSize = appliedSize + 'px';
    // apply css by js
    span.style.fontSize = appliedSize
    console.log(appliedSize)
}

// decreasefontsize function
function decreasefontsize(){
    let currentSize = window.getComputedStyle(span).fontSize;
    // remove px 
    currentSize = parseInt(currentSize);
    // increase size
    let appliedSize = currentSize - 2;
    // add px by concatenation 
    appliedSize = appliedSize + 'px';
    // apply css by js
    span.style.fontSize = appliedSize
    console.log(appliedSize)
}