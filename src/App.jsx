
import { useState, useEffect } from 'react'
import Customer from './Customer.jsx'
import './App.css'

function App() {

  const [activePage, setActivePage] = useState("Dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [idNumber, setIdNumber] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")

  const [customers, setCustomers] = useState([])
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("http://localhost:8080/customers")
        .then(response => response.json())
        .then(data => setCustomers(data))
  }, [])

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

  function changePage(page) {
    setActivePage(page)
    setSidebarOpen(false)
    setSelectedCustomer(null)
  }

  return (
      <div className="app-layout">

        <aside className={sidebarOpen ? "sidebar open" : "sidebar"}>

          <div className="sidebar-logo">
            <h2>Loan Platform</h2>
          </div>

          <nav>
            <button
                className={activePage === "Dashboard" ? "active" : ""}
                onClick={() => changePage("Dashboard")}
            >
              Dashboard
            </button>

            <button
                className={activePage === "Customers" ? "active" : ""}
                onClick={() => changePage("Customers")}
            >
              Customers
            </button>

            <button
                className={activePage === "Loans" ? "active" : ""}
                onClick={() => changePage("Loans")}
            >
              Loans
            </button>

            <button
                className={activePage === "Settings" ? "active" : ""}
                onClick={() => changePage("Settings")}
            >
              Settings
            </button>
          </nav>

        </aside>

        <div className="main-area">

          <header className="top-header">

            <button
                className="menu-button"
                onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              ☰
            </button>

            <h2>Loan Management</h2>

          </header>

          <main className="page-content">

            <h1>{activePage}</h1>


            {activePage === "Dashboard" && (

                <div className="dashboard">

                  <p className="welcome-text">
                    Here's an overview of your lending business.
                  </p>

                  <div className="dashboard-stats">

                    <div className="stat-card">
                      <h3>Total Customers</h3>
                      <p className="stat-number">{customers.length}</p>
                      <span>Registered customers</span>
                    </div>

                    <div className="stat-card">
                      <h3>Active Loans</h3>
                      <p className="stat-number">Coming soon</p>
                      <span>Currently active loans</span>
                    </div>

                    <div className="stat-card">
                      <h3>Outstanding Balance</h3>
                      <p className="stat-number">Coming soon</p>
                      <span>Total amount still owed</span>
                    </div>

                    <div className="stat-card">
                      <h3>Overdue Loans</h3>
                      <p className="stat-number">Coming soon</p>
                      <span>Loans past their due date</span>
                    </div>

                  </div>

                  <div className="dashboard-bottom">

                    <div className="dashboard-panel">
                      <h2>Recent Activity</h2>
                      <p>Activity tracking will be available here.</p>
                    </div>

                    <div className="dashboard-panel">
                      <h2>Quick Actions</h2>

                      <button onClick={() => changePage("Customers")}>
                        Manage Customers
                      </button>
                    </div>

                  </div>

                </div>

            )}


            {activePage === "Customers" && (

                <div>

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
                          id={customer.id}
                          firstName={customer.firstName}
                          lastName={customer.lastName}
                          phoneNumber={customer.phoneNumber}
                          email={customer.email}
                          onView={() => setSelectedCustomer(customer)}
                      />
                  ))}

                  {selectedCustomer && (
                      <div>
                        <h2>Customer Details</h2>

                        <p>Customer ID: {selectedCustomer.id}</p>
                        <p>First Name: {selectedCustomer.firstName}</p>
                        <p>Last Name: {selectedCustomer.lastName}</p>
                        <p>Phone Number: {selectedCustomer.phoneNumber}</p>
                        <p>ID Number: {selectedCustomer.idNumber}</p>
                        <p>Email: {selectedCustomer.email}</p>
                        <p>Address: {selectedCustomer.address}</p>

                        <button onClick={() => setSelectedCustomer(null)}>
                          Close Details
                        </button>
                      </div>
                  )}

                </div>
            )}

            {activePage === "Loans" && (
                <p>Loan management will be built here.</p>
            )}

            {activePage === "Settings" && (
                <p>Application settings will be built here.</p>
            )}

          </main>

        </div>

      </div>
  )
}

export default App
