import { useEffect, useState } from "react";
import axios from "axios";

function Sales() {

  const [customerName, setCustomerName] = useState("");
  const [amount, setAmount] = useState("");

  const [sales, setSales] = useState([]);

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/api/sales/"
      );

      setSales(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const saveSale = async () => {

    try {

      await axios.post(
        "http://127.0.0.1:8000/api/sales/",
        {
          customer_name: customerName,
          amount: amount
        }
      );

      fetchSales();

      setCustomerName("");
      setAmount("");

    } catch (error) {

      console.log(error);

    }
  };

  const deleteSale = async (id) => {

    try {

      await axios.delete(
        `http://127.0.0.1:8000/api/sales/${id}/`
      );

      fetchSales();

    } catch (error) {

      console.log(error);

    }
  };

  const totalSales = sales.reduce(
    (total, sale) => total + parseFloat(sale.amount),
    0
  );

  return (

    <div style={{ padding: "30px", fontFamily: "Arial" }}>

      <h1>Sales Page</h1>

      <hr />

      <h2>Create Sale</h2>

      <div style={{ marginTop: "20px" }}>

        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) =>
            setCustomerName(e.target.value)
          }
          style={{
            padding: "10px",
            marginRight: "10px"
          }}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
          style={{
            padding: "10px",
            marginRight: "10px"
          }}
        />

        <button
          onClick={saveSale}
          style={{
            padding: "10px 20px",
            backgroundColor: "blue",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Save Sale
        </button>

      </div>

      <h2 style={{ marginTop: "30px" }}>
        Total Sales: KES {totalSales}
      </h2>

      <h2 style={{ marginTop: "40px" }}>
        Sales List
      </h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          width: "100%",
          marginTop: "20px"
        }}
      >

        <thead>

          <tr>
            <th>ID</th>
            <th>Customer Name</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {sales.map((sale) => (

            <tr key={sale.id}>

              <td>{sale.id}</td>

              <td>{sale.customer_name}</td>

              <td>KES {sale.amount}</td>

              <td>{sale.created_at}</td>

              <td>

                <button
                  onClick={() => deleteSale(sale.id)}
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

export default Sales;