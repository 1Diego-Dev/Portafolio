document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Convertimos la lista de botones a un Array para poder usar indexOf()
    const btnsOpenModal = Array.from(document.querySelectorAll('.btn-open-modal'));
    const modals = document.querySelectorAll('.modal');
    const btnsCloseModal = document.querySelectorAll('.modal__close'); 

    // 2. Función genérica para cerrar cualquier modal activo
    const closeModal = () => {
        const activeModal = document.querySelector('.modal.modal--active');
        if (activeModal) {
            activeModal.classList.remove('modal--active');
            document.body.style.overflow = 'auto'; 
        }
    };

    // 3. Emparejamiento por índice
    btnsOpenModal.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); 
            
            // Averiguamos qué botón exacto se hizo clic (0 o 1)
            const clickedBtn = e.currentTarget;
            const index = btnsOpenModal.indexOf(clickedBtn);
            
            // Abrimos el modal que esté en esa misma posición (0 o 1)
            if (modals[index]) {
                modals[index].classList.add('modal--active');
                document.body.style.overflow = 'hidden'; 
            }
        });
    });

    // 4. Cerrar con la X
    btnsCloseModal.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    // 5. Cerrar al hacer clic en el fondo negro
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal();
        }
    });

    // 6. Cerrar con la tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
});