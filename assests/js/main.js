
const form = document.getElementById("myform");

form.addEventListener("submit" , async(e)=>{
e.preventDefault();

const formData = new FormData(form);
const obj = Object.fromEntries([...formData]);
const json = JSON.stringify(obj);


try{
    const response = await fetch ("https://example.com/api" , {
        method : "post" ,
        headers :{
             "Content-type": "application/json"  
        }, 
        body :json
    });
 
    const result = await response.json();
    console.log("پاسخ سرور:" , result);
    
}catch (error){
    console.error("خطا ذر ارسال:" , error);
}
});





