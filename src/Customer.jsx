function Customer({firstName, lastName, phoneNumber, email}) {

    return (
        <div>
            <h3>{firstName} {lastName}</h3>
            <p>Phone: {phoneNumber}</p>
            <p>Email: {email}</p>
        </div>
    )

}

export default Customer