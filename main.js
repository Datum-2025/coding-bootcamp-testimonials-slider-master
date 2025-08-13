const prevBtn = document.querySelector('#prev-btn');
const nextBtn = document.querySelector('#next-btn');

const userImg = document.querySelector('#user-img');

const userTestimonial = document.querySelector('#testimonial');
const userName = document.querySelector('.user-name');
const userDegree = document.querySelector('.user-degree');
//se construye un objeto para cambiar la vista
const user = [
    {
        imageUrl: './images/image-tanya.jpg',
        testimonial: '“ I’ve been interested in coding for a while but never taken the jump, until now. I couldn’t recommend this course enough. I’m now in the job of my dreams and so excited about the future. ”',
        name: 'Tanya Sinclair',
        degree: 'UX Engineer'
    },
    {
        imageUrl: './images/image-john.jpg',
        testimonial: '“ If you want to lay the best foundation possible I’d recommend taking this course. The depth the instructors go into is incredible. I now feel so confident about starting up as a professional developer. ” ',
        name: 'John Tarkpor',
        degree: 'Junior Front-end Developer'
    }
]
//constante para adseder a la informacion de los usuarios
const updateProfileInfo = ()=>{
    userImg.setAttribute('src', user[imageIndex].imageUrl)
    userTestimonial.textContent = user[imageIndex].testimonial
    userName.textContent = user[imageIndex].name
    userDegree.textContent = user[imageIndex].degree   
}

let imageIndex = 0;

prevBtn.addEventListener('click', ()=>{
    userImg.setAttribute('src', user[0].imageUrl)
    if(imageIndex === 0){
        imageIndex = user.length -1;
    }else{
        imageIndex--
    }
    updateProfileInfo();    
})
nextBtn.addEventListener('click', ()=>{
    if(imageIndex === user.length - 1){
        imageIndex = 0;
    }else{
        imageIndex++
    }
    updateProfileInfo(); 
})

