<?php
    include "database.php";

    $json = file_get_contents("php://input");
    $array = json_decode($json,true);

    if($array){
        $fullname = trim($array["fullname"]);
        $matric = trim($array["matric"]);
        $email = trim($array["email"]);
        $password = trim($array["password"]);
        $confirm_hash = trim($array['confirm_hash']);

        $error = [];

        if(empty($fullname)){
            $error["fullname"] = "Enter your Fullname";
        }
        if(empty($matric)){
            $error['matric'] = "Enter matric Number";
        }
          if(empty($email)){
            $error['email'] = "Please input Email";
        }
        if(empty($password)){
            $error['password'] = "Please input Password";
        }
        if(empty($confirm_hash)){
            $error['confirm_hash'] = "Please Confirm password";
        }elseif($confirm_hash !== $password){
            $error['confirm_hash'] = "Password Mismatch";
        }
        if(empty($error)){
            
            $response = array();

            try{
                $hashed = password_hash($password, PASSWORD_BCRYPT);
                $stmt = $conn->prepare("INSERT INTO quiz_details (fullname, matric, email, hash, date_created, time_created) 
                VALUES (:fn, :mt, :em, :hs, NOW(), NOW())");
                $data = array(
                    ":fn" => $fullname,
                    ":mt" => $matric,
                    ":em" => $email,
                    ":hs" => $hashed
                );
                $stmt -> execute($data);
                $response['success'] = true;
                $response['message'] = "Registration Successful";
            }catch(Exception $e){
                $response['failed'] = true;
                $response['fail'] = $e->getMessage();

            }
        }else{
            // foreach ($error as $value){
            //     echo $value . "<br>";
            // }
            $response['success'] = false;
            $response['errors'] = $error;
        }
    }
    echo $res = json_encode($response);
?>