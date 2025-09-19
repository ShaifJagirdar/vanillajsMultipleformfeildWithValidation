document.addEventListener("DOMContentLoaded", function(){
    const btnsubmit = document.querySelector('#submit');
    let error = document.getElementById('error');
    let fname = document.getElementById('fname');
    let lname = document.getElementById('lname');
    let allinputs = document.querySelectorAll('input[type="text"]');

    btnsubmit.addEventListener('click', function(e){
        e.preventDefault();
        // console.log("Button clicked");
        // error.textContent = " Submit button clicked";
        // if(fname.value === "" && lname.value === ""){
        //     error.textContent = "Both the feild are required";
        //     error.style.color = "red";
        // }
        for(let i=0; i<allinputs.length; i++){
            if(allinputs[i].value.trim() === ""){
                error.textContent = "All the feild are required";
                break;
            }
            else{
                error.textContent = "";
            }
        }
    })
})