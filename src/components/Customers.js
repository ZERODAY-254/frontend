import { useEffect, useState } from "react";
import axios from "axios";

function Customers() {

  const [customers, setCustomers] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/api/customers/"
      );

      setCustomers(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const addCustomer = async () => {

    try {

      await axios.post(
        "http://127.0.0.1:8000/api/customers/",
        {
          name,
          email,
          phone,
          address
        }
      );

      fetchCustomers();

      setName("");
      setEmail("");
      setPhone("");
      setAddress("");

    } catch (error) {

      console.log(error);

    }
  };

  const deleteCustomer = async (id) => {

    try {

      await axios.delete(
        `http://127.0.0.1:8000/api/customers/${id}/`
      );

      fetchCustomers();

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div style={{ padding: "30px", fontFamily: "Arial" }}>

      <h1>Customers Management</h1>

      <hr />

      <h2>Add Customer</h2>

      <div style={{ marginBottom: "20px" }}>

        <input
          type="text"
          placeholder="Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "10px", marginRight: "10px" }}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "10px", marginRight: "10px" }}
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ padding: "10px", marginRight: "10px" }}
        />

        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{ padding: "10px", marginRight: "10px" }}
        />

        <button
          onClick={addCustomer}
          style={{
            padding: "10px 20px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Add Customer
        </button>

      </div>

      <h2>Customers List</h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          width: "100%"
        }}
      >

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {customers.map((customer) => (

            <tr key={customer.id}>

              <td>{customer.id}</td>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.phone}</td>
              <td>{customer.address}</td>

              <td>

                <button
                  onClick={() => deleteCustomer(customer.id)}
                  style={{
                    backgroundColor: "red",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    cursor: "pointer"
                  }}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default Customers;