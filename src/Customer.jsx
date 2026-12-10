
function Customer({ id, firstName, lastName, phoneNumber, email, onView }) {

    return (
        <tr>
            <td>{id}</td>
            <td>{firstName} {lastName}</td>
            <td>{phoneNumber}</td>
            <td>{email}</td>
            <td>
                <button onClick={onView}>
                    View Details
                </button>
            </td>
        </tr>
    )
}

export default Customer
