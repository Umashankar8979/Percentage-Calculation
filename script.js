function percentage(){
    let total = document.getElementById('total')
    let actual =  document.getElementById('actual')
    let percentage = parseFloat((actual.value/total.value)*100).toFixed(1);
    let result = document.getElementById('result');
    if (total.value=="" || actual.value==""){
        alert("please Enter Scores Ok👍")
    }
    else{
    result.textContent = `Your Percenatge: ${percentage}%`
    result.style.border = '3px solid green'
    result.style.borderRadius = '4px';
    result.style.backgroundColor = 'black'
    }
}