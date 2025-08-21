import React, { useEffect, useState } from "react";
import "./LoginForm.css";
import { users } from "../dashboard/data";
import type { User } from "../dashboard/type";
import { useConsoleLog } from "../../hooks/useVerfication";

const LoginForm: React.FC = () => {
  const [username, setUsername] = useState("");
  const [errors, setErrors] = useState({
    username: "",
  });

  const [listUsers, setListtUsers] = useState<User[]>(users);
  const [showTable, setShowTable] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      username: username.length === 0 ? "نام الزامی است" : "",
    };
    setErrors(newErrors);

    if (!newErrors.username) {
      const userNames = listUsers.map((item) => item.userName);
      if (userNames.includes(username)) {
        const findUser = listUsers.find((item) => item.userName === username);
        if (findUser) {
          setShowTable(true);
          setSelectedUser(findUser);
        }
      } else {
        setListtUsers((item) => [
          ...item,
          {
            address: "",
            age: 0,
            id: 45664,
            isActive: true,
            name: "",
            userName: username,
          },
        ]);
      }
      // setUsers([...users, { username, age, address }]);
    }
  };
  useConsoleLog({ user: "dasdsad" });

  return (
    <div style={{ padding: "20px" }}>
      {!showTable ? (
        <form onSubmit={handleSubmit}>
          <div>
            <label>نام</label>
            <input
              type="text"
              className="inp"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="نام خود را وارد کنید"
            />
            {errors.username && <p>{errors.username}</p>}
          </div>
          <input type="checkbox" />
          مرا به خاطر بسپار
          <a href="#"></a>
          <button type="submit">ورود</button>
        </form>
      ) : (
        <table border={1} cellPadding={10}>
          <thead>
            <tr>
              <th>نام</th>
              <th>سن</th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {selectedUser && (
              <tr>
                <td>{selectedUser.userName}</td>
                <td>{selectedUser.age}</td>
                <td>{selectedUser.birthDate}</td>
                <td>{selectedUser.id}</td>
                <td>{selectedUser.isManager}</td>
                <td>{selectedUser.isActive}</td>
                <td>{selectedUser.joinDate}</td>
                <td>{selectedUser.salary}</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default LoginForm;
