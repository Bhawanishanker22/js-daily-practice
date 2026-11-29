console.log(document.querySelector('.js-button').classList.contains('js-button'));

        function toggle(selector){
            const button = document.querySelector(selector);
            if(!button.classList.contains('is-toggled')){
                button.classList.add('is-toggled');
            } else{
                button.classList.remove('is-toggled');
            }
        }