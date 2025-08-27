import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../constants/API_URL";

const Users = () => {
  const [users, setUsers] = useState([]);

  // Fetch all users
  useEffect(() => {
    const token = localStorage.getItem("access-user");
    axios
      .get(`${API_URL}/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);

        // Redirect if unauthorized
        if (error.response && error.response.status === 401) {
          localStorage.removeItem("access-user");
          window.location.href = "/login";
        }
      });
  }, []);

  // Change user status
  const changeStatus = async (obj) => {
    const token = localStorage.getItem("access-user");
    try {
      let response = await axios.put(
        `${API_URL}/users/changestatus/${obj._id}/${obj.status}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data);

      // Toggle the user's status
      let updatedStatus = !obj.status;
      setUsers((prevUsers) =>
        prevUsers.map((item) =>
          item._id === obj._id ? { ...item, status: updatedStatus } : item
        )
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  return (
    <div className="container my-4">
      <div className="row">
        <div className="col-md-12">
          <h4>List of All Users</h4>
          <table className="table table-dark table-bordered my-3 table-striped table-hover">
            <thead>
              <tr>
                <th>S.No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.contact}</td>
                  <td>
                    <button
                      onClick={() => changeStatus(item)}
                      className={
                        "btn btn-sm " +
                        (item.status ? "btn-danger" : "btn-success")
                      }
                    >
                      {item.status ? "Deactive" : "Active"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
