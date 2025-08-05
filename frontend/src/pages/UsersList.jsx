import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEditModal, setIsEditModal] = useState(false);
  const [isDeleteModal, setIsDeleteModal] = useState(false);
  const [editUser, setEditUser] = useState({
    username: "",
    dob: "",
    password: "",
    role: "",
  });

  const fetchUsers = async () => {
    const response = await axios.get("http://localhost:3000/users-list");

    if (response?.data?.success) {
      setUsers(response?.data?.data);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [selectedUser]);

  console.log({ selectedUser });

  const handleEdit = (user) => {
    setSelectedUser(user);
    setEditUser(user);
    setIsEditModal(true);
  };
  const handleDelete = (user) => {
    setSelectedUser(user);
    setIsDeleteModal(true);
  };

  const cancelDelete = () => {
    setIsDeleteModal(false);
  };

  const deleteConfirm = async (userId) => {
    console.log({ userId });

    const response = await axios.post("http://localhost:3000/delete-user", {
      userId: userId,
    });
    if (response?.data?.success) {
      alert("User Deleted successfully");
      setSelectedUser(null);
      setIsDeleteModal(false);
    }
  };

  const confirmEdit = async (e) => {
    e.preventDefault();
    console.log({ editUser });

    const response = await axios.put("http://localhost:3000/edit-user", {
      username: editUser.username,
      role: editUser.role,
      dob: editUser.dob,
      password: editUser.password,
      userId: editUser._id,
    });
    console.log({ editedUSer: response });
    if (response?.data?.success) {
      setIsEditModal(false);
      setSelectedUser(null);
    }
  };

  return (
    <div>
      <h1>Users List </h1>
      <table style={{ margin: "auto" }}>
        <tr>
          <th>Name</th>
          <th>Role</th>
          <th>Dob</th>
          <th>Actions</th>
        </tr>
        {users?.map((user) => {
          return (
            <tr key={user._id}>
              <td>{user.username}</td>
              <td>{user.role}</td>
              <td>{user.dob}</td>
              <td>
                <button onClick={() => handleEdit(user)}>Edit</button>
                <button onClick={() => handleDelete(user)}> Delete</button>
              </td>
            </tr>
          );
        })}
      </table>

      {isDeleteModal ? (
        <div className="">
          <p>Are you sure you want to delete {selectedUser?.username} ?</p>
          <div>
            <button onClick={() => deleteConfirm(selectedUser._id)}>Yes</button>
            <button onClick={cancelDelete}>No</button>
          </div>
        </div>
      ) : null}

      {isEditModal ? (
        <div>
          <p>Edit User</p>
          <form>
            <div>
              Username
              <input
                type="text"
                name=""
                id=""
                value={editUser.username}
                onChange={(e) =>
                  setEditUser({ ...editUser, username: e.target.value })
                }
              />
            </div>
            <div>
              Password
              <input
                type="password"
                name=""
                id=""
                value={selectedUser.password}
                onChange={(e) =>
                  setEditUser({ ...editUser, password: e.target.value })
                }
              />
            </div>
            <div>
              Role:
              {/* <span>{selectedUser.role}</span> */}
              <select
                onChange={(e) =>
                  setEditUser({ ...editUser, role: e.target.value })
                }
              >
                <option value="admin" selected={selectedUser.role === "admin"}>
                  admin
                </option>
                <option
                  value="manager"
                  selected={selectedUser.role === "manager"}
                >
                  manager
                </option>
                <option
                  value="employee"
                  selected={selectedUser.role === "employee"}
                >
                  employee
                </option>
              </select>
              <div>
                Date of birth
                <input
                  type="date"
                  value={selectedUser.dob}
                  onClick={(e) =>
                    editUser({ ...editUser, dob: e.target.value })
                  }
                />
              </div>
            </div>
            <input type="submit" value="Edit" onClick={confirmEdit} />
          </form>
        </div>
      ) : null}
    </div>
  );
};

export default UsersList;
