document.addEventListener('DOMContentLoaded', function () {

    document.querySelectorAll('.info-item .info-item-top').forEach(header => {

        header.addEventListener('click', () => {

            const item = header.closest('.info-item');
            const content = item.querySelector('.info-item-bottom');

            if (item.classList.contains('open')) {
                content.style.height = content.scrollHeight + 'px';
                requestAnimationFrame(() => {
                    content.style.height = '0px';
                });
                item.classList.remove('open');
            } else {
                content.style.height = '0px';
                item.classList.add('open');
                requestAnimationFrame(() => {
                    content.style.height = content.scrollHeight + 'px';
                });
            }
            
            content.addEventListener('transitionend', () => {
                if (item.classList.contains('open')) {
                    content.style.height = 'auto';
                }
            }, { once: true });

        });

    });


});