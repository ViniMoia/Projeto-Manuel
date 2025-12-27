const viwe = new IntersectionObserver( (entries) =>{
   entries.forEach((show) =>{
    if(show.isIntersecting){
        show.target.classList.add('show')
    }else{
        show.target.classList.remove('show')
    }
   })

})

const elementos = document.querySelectorAll('.hidden')

elementos.forEach((tags) => viwe.observe(tags))