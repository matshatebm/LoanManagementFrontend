
import { useState, useEffect, useRef } from 'react'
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
  const [searchTerm, setSearchTerm] = useState("")

  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [editingCustomer, setEditingCustomer] = useState(null)

  const [error, setError] = useState("")
  const [showCustomerForm, setShowCustomerForm] = useState(false)

  const customerDetailsRef = useRef(null)

  useEffect(() => {
    fetch("http://localhost:8080/customers")
        .then(response => response.json())
        .then(data => setCustomers(data))
  }, [])

  useEffect(() => {

    if (selectedCustomer) {
      customerDetailsRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center"
      })
    }

  }, [selectedCustomer])

  useEffect(() => {

    if (editingCustomer) {

      setFirstName(editingCustomer.firstName)
      setLastName(editingCustomer.lastName)
      setPhoneNumber(editingCustomer.phoneNumber)
      setIdNumber(editingCustomer.idNumber)
      setEmail(editingCustomer.email)
      setAddress(editingCustomer.address)

      setShowCustomerForm(true)
    }

  }, [editingCustomer])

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

          closeCustomerForm()

        })
        .catch(error => {
          setError("Unable to connect to the server. Please try again")
        })
  }


  function updateCustomer(event) {

    event.preventDefault()
    setError("")

    const updatedCustomer = {
      firstName: firstName,
      lastName: lastName,
      phoneNumber: phoneNumber,
      idNumber: idNumber,
      email: email,
      address: address
    }

    fetch(`http://localhost:8080/customers/${editingCustomer.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedCustomer)
    })
        .then(response => {

          if (!response.ok) {
            throw new Error("Unable to update customer.")
          }

          return response.json()

        })
        .then(data => {

          setCustomers(customers.map(customer => {

            if (customer.id === data.id) {
              return data
            }

            return customer

          }))

          setSelectedCustomer(data)
          setEditingCustomer(null)
          closeCustomerForm()

          setFirstName("")
          setLastName("")
          setPhoneNumber("")
          setIdNumber("")
          setEmail("")
          setAddress("")

        })
        .catch(error => {
          setError("Unable to update customer. Please try again.")
        })
  }

  function closeCustomerForm() {

    setShowCustomerForm(false)
    setEditingCustomer(null)
    setError("")

    setFirstName("")
    setLastName("")
    setPhoneNumber("")
    setIdNumber("")
    setEmail("")
    setAddress("")

  }

  function deleteCustomer() {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this customer?"
    )

    if (confirmDelete) {
      fetch(`http://localhost:8080/customers/${selectedCustomer.id}`, {
        method: "DELETE"
      })
          .then(response => {
            if (!response.ok) {
              throw new Error("Unable to delete customer.")
            }

            setCustomers(customers.filter(customer => {
              return customer.id !== selectedCustomer.id
            }))

            setSelectedCustomer(null)
          })
          .catch(error => {
            alert("Unable to delete customer. Please try again.")
          })
    }
  }


  function changePage(page) {
    setActivePage(page)
    setSidebarOpen(false)
    setSelectedCustomer(null)
    setShowCustomerForm(false)
  }

  return (
      <div className="app-layout">

        <aside className={sidebarOpen ? "sidebar open" : "sidebar"}>

          <div className="sidebar-logo">

            <h2>Loan Platform</h2>

            <button
                className="close-sidebar-button"
                onClick={() => setSidebarOpen(false)}
            >
              ×
            </button>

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

                <div className="customers-page">

                  <div className="customers-header">
                    <div>
                      <h2>Customer Management</h2>
                      <p>Manage your registered customers.</p>
                    </div>
                  </div>

                  {showCustomerForm && (

                      <div className="modal-overlay">

                        <div className="customer-modal">

                          <div className="modal-header">
                            <h2>{editingCustomer ? "Edit Customer" : "Add New Customer"}</h2>

                            <button
                                className="close-button"
                                onClick={closeCustomerForm}
                            >
                              ×
                            </button>
                          </div>

                          {error && <p className="error-message">{error}</p>}

                          <form onSubmit={editingCustomer ? updateCustomer : addCustomer}>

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

                            <div className="modal-actions">
                              <button
                                  type="button"
                                  className="cancel-button"
                                  onClick={closeCustomerForm}
                              >
                                Cancel
                              </button>

                              <button type="submit">
                                {editingCustomer ? "Update Customer" : "Save Customer"}
                              </button>
                            </div>

                          </form>

                        </div>

                      </div>

                  )}

                  <div className="customer-table-panel">

                    <div className="customer-list-header">

                      <h2>Registered Customers</h2>

                    </div>

                    <div className="customer-list-actions">

                      <input
                          type="text"
                          placeholder="Search customers..."
                          value={searchTerm}
                          onChange={(event) => setSearchTerm(event.target.value)}
                      />

                      <button
                          className="add-customer-button"
                          onClick={() => setShowCustomerForm(true)}
                      >
                        + Add Customer
                      </button>

                    </div>

                    <table className="customer-table">

                      <thead>
                      <tr>
                        <th>ID</th>
                        <th>Customer Name</th>
                        <th>Phone Number</th>
                        <th>Email</th>
                        <th>Actions</th>
                      </tr>
                      </thead>

                      <tbody>

                      {customers.length === 0 && (
                          <tr>
                            <td colSpan="5">
                              No customers registered yet.
                            </td>
                          </tr>
                      )}

                      {customers.filter((customer) =>
                          (customer.firstName + " " + customer.lastName).toLowerCase().includes(searchTerm.toLowerCase()) ||
                          customer.phoneNumber.includes(searchTerm)
                      ).map((customer) => (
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

                      </tbody>

                    </table>

                  </div>

                  {selectedCustomer && (
                      <div className="customer-details-panel" ref={customerDetailsRef}>

                        <h2>Customer Details</h2>

                        <p>Customer ID: {selectedCustomer.id}</p>
                        <p>First Name: {selectedCustomer.firstName}</p>
                        <p>Last Name: {selectedCustomer.lastName}</p>
                        <p>Phone Number: {selectedCustomer.phoneNumber}</p>
                        <p>ID Number: {selectedCustomer.idNumber}</p>
                        <p>Email: {selectedCustomer.email}</p>
                        <p>Address: {selectedCustomer.address}</p>

                        <div className="customer-details-actions">

                          <div className="customer-details-left">
                            <button onClick={() => setEditingCustomer(selectedCustomer)}>
                              Edit Customer
                            </button>

                            <button onClick={() => setSelectedCustomer(null)}>
                              Close Details
                            </button>
                          </div>

                          <button
                              className="delete-customer-button"
                              onClick={deleteCustomer}
                          >
                            🗑 Delete Customer
                          </button>

                        </div>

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
