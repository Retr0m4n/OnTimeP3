
import "./Button.css"

// Knappen åbner formularen via CalendarPage
function Button({ onClick }) {
    return (
        <div className="Button">
            <button
                className="modal-btn modal-btn-open"
                onClick={onClick}
            >
                + Log Time
            </button>
        </div>
    )
}

export default Button