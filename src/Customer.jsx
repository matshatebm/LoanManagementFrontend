function Customer({ firstName, lastName, phoneNumber, email, onView, id }) {
    return (
        <div>
            <h3>{firstName} {lastName}</h3>
            <p>Phone: {phoneNumber}</p>
            <p>Email: {email}</p>
            <button onClick={onView}>View Details</button>
        </div>
    )

}



export default Customer