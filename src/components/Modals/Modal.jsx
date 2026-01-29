const Modal = ({children,isOpen,close,title}) => {
    if (!isOpen) return null;
    return (
        <dialog className={`modal ${isOpen && 'modal-open'} w-11/12 max-w-sm md:max-w-md`}>
            <div className={"modal-box"}>
                <h3 className="font-bold text-lg">{title}</h3>
                <div className="modal-action">
                    {children}
                    <button className="btn btn-sm btn-ghost btn-circle absolute right-2 top-2" onClick={close}>X</button>
                </div>

            </div>
        </dialog>
    );
}
export default Modal;