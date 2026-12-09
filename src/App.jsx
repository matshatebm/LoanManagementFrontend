import { useState, useEffect } from 'react'
import Customer from './Customer.jsx'


function App() {

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [idNumber, setIdNumber] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")

  const [customers, setCustomers] = useState([])

  useEffect(() => {
    fetch("http://localhost:8080/customers")
        .then(response => response.json())
        .then(data => setCustomers(data))
  }, [])

  const [error, setError] = useState("")

  function addCustomer(event) {

    event.preventDefault()

    setError("")

    const newCustomer = {
      firstName: firstName,
      lastName: lastName,
      phoneNumber: phoneNumber,
      idNumber: idNumber,
      email: email,
      address: address
    }

    fetch("http://localhost:8080/customers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newCustomer)
    })
        .then(response => {

          if (!response.ok) {
            throw new Error("Unable to add customer. Please try again.")
          }

          return response.json()

        })
        .then(data => {
          setCustomers(customers.concat(data))

          setFirstName("")
          setLastName("")
          setPhoneNumber("")
          setIdNumber("")
          setEmail("")
          setAddress("")
        })

        .catch(error => {
          setError("Unable to connect to the server. Please try again")
        })

  }

  return (
      <>
        <h1>Customer Management</h1>

        <h2>Add Customer</h2>

        {error && <p>{error}</p>}

        <form onSubmit={addCustomer}>

          <div>
            <label>First Name:</label>
            <input
                type="text"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                required
            />
          </div>

          <div>
            <label>Last Name:</label>
            <input
                type="text"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                required
            />
          </div>

          <div>
            <label>Phone Number:</label>
            <input
                type="text"
                value={phoneNumber}
                onChange={(event) => setPhoneNumber(event.target.value)}
                required
            />
          </div>

          <div>
            <label>ID Number:</label>
            <input
                type="text"
                value={idNumber}
                onChange={(event) => setIdNumber(event.target.value)}
                required
            />
          </div>

          <div>
            <label>Email:</label>
            <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div>
            <label>Address:</label>
            <input
                type="text"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
            />
          </div>

          <button type="submit">Add Customer</button>

        </form>

        <h2>Customer List</h2>

        {customers.map((customer) => (
            <Customer
                key={customer.id}
                firstName={customer.firstName}
                lastName={customer.lastName}
                loanAmount={customer.loanAmount}
                phoneNumber={customer.phoneNumber}
                email={customer.email}
            />
        ))}

      </>
  )

}

export default App