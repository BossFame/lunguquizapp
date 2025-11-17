const signup = document.getElementById("signup-btn");

signup.addEventListener("click", (e)=>{
    // e.preventDefault();

    const fullname = document.getElementById("fullname");
    const matric = document.getElementById("matric");
    const password = document.getElementById("password");
    const email = document.getElementById("email");
    const confirm_hash = document.getElementById("confirm_hash");

    if(fullname.value.length < 1 || matric.value.length < 1 || email.value.length < 1 || password.value.length < 1 || confirm_hash.value.length < 1){
        alert("Input required values");
    }else if(confirm_hash.value !== password.value){
        alert("Password does not tally");
    }else{
        const data = {
            "fullname": fullname.value,
            "matric": matric.value,
            "password": password.value,
            "email": email.value,
            "confirm_hash": confirm_hash.value
        }

         var json = JSON.stringify(data);

        const xhr = new XMLHttpRequest();
        xhr.onreadystatechange = function(){
            if(xhr.readyState == 4 && xhr.status == 200){
                    console.log(xhr.responseText);
                    const res = JSON.parse(xhr.responseText);
                    if(res.success){
                        alert(res.message);
                        window.location = "quizlogin.html";
                    }else if(res.failed){
                        alert(res.fail);
                    }else{
                        alert("Kindly input all necessary details");
                    }
            }
        }

        xhr.open("POST","quizsignup.php",true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.send(json);
    }
})