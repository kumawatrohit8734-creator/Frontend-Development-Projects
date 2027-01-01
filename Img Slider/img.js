let imageno = 1;
    displayImg(imageno);
    function nexting(n){
        displayImg(imageno += n);
    }
    function currentSlide(n){
        displayImg(imageno = n);
    }
    function displayImg(n){
        let i;
        let image = document.querySelectorAll('#img');
        let dots = document.getElementsByClassName('dot');

        if(n > image.length){
            imageno = 1;
        }
        if(n < 1){
           imageno = image.length;
        }
        for(i=0; i < image.length; i++){
            image[i].style.display = "none";
        }
        for(i=0; i < dots.length; i++){
            dots[i].className = dots[i].className.replace('active','');
        }
        image[imageno - 1].style.display = "block";
       dots.className = "active";
}