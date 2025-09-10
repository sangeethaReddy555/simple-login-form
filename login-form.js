let unamein=document.querySelector('#uname')
        let upwdin=document.querySelector('#upwd')
        let form=document.querySelector('#form')
        form.addEventListener('submit',function(event){
            event.preventDefault();
            let usn=unamein.value;
            let pw=upwdin.value;
            
            console.log(usn,pw)
            form.reset()
            
            
        })