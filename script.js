


// FAQ toggle
document.querySelectorAll(".faq-question").forEach(btn=>{
    btn.addEventListener("click",function(){

        let ans = this.nextElementSibling;

        if(ans.style.display === "block"){
            ans.style.display = "none";
        }else{
            ans.style.display = "block";
        }

    });
});