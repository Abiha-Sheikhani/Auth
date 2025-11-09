import Supabase from "./config.js";

let SignupBtn = document.getElementById('SignupBtn')
let email = document.getElementById('email')
let password = document.getElementById('password')

// console.log(SignupBtn,email,password)

async  function Signup(){
try{
    if(!email.value){
        alert('please enter your email')
        return
    }
    if(!password.value){
        alert('please enter your password')
        return
    }
    const { data, error } = await Supabase.auth.signUp({
        email: email.value,
        password: password.value,
      })
      if(error){
        console.log(error);
    }
      else{
        console.log(data);
        window.location.href = './home.html'
        
      }
}
catch(err){
console.log(err);

}
}
SignupBtn && SignupBtn.addEventListener('click',Signup)