const login = document.getElementById("login-btn");
const lungus = document.getElementById("lungus");
const details = document.getElementById("details");


login.addEventListener("click", (e)=>{
    const matric = document.getElementById("matric");
    const password = document.getElementById("password");

    if(matric.value == "" || password.value == ""){
        alert("Please input all required values");
    }else{
        const data = {
            "matric": matric.value,
            "password": password.value
        };

        var json = JSON.stringify(data);

        const xhr = new XMLHttpRequest();
        xhr.onreadystatechange = function(){
            if(xhr.readyState == 4 && xhr.status == 200){
                console.log(xhr.responseText);
                const res = JSON.parse(xhr.responseText);
                if(res.pass){
                    alert(res.success);
                    //sessionStorage.setItem("user_id", btoa(res.matric));
                    window.location = "quiz.html";
                }else if(res.error){
                    alert(res.error);
                }else{
                    alert(res.failed);
                }
            }
        };

    xhr.open("POST","quizlogin.php",true);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(json);

    }
});