// // import { useState } from "react";
// import React, { useState } from "react";
// import './LoginForm.css'
// interface LoginFormProps {
//   onSubmit: (username: string, age: string , address:string) => void;
// }

// const LoginForm = ({ onSubmit }: LoginFormProps) => {
//   const [username, setUsername] = useState("");
//   const [age, setAge] = useState("");
//   const [address, setAddress] = useState("");
//   const [errors, setErrors] = useState({
//     username: "",
//     age: "",
//     address:""
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     const newErrors = {
//       username: username.length === 0 ? "نام الزامی است" : "",
//       age: age.length === 0 ? " سن الزامی است" : "",
//       address: address.length === 0 ? " آدرس الزامی است" : "",
//     };
    
//     setErrors(newErrors);
    
//     if (!newErrors.username && !newErrors.age && !newErrors.address) {
//       onSubmit(username,age,address);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <div>
//         <label>
//           نام 
//         </label>
//         <input
//           type="string"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           placeholder="نام خود را وارد کنید"
//         />
//         {errors.username && <p >{errors.username}</p>}
//       </div>
//       <div >
//         <label >
//            سن 
//         </label>
//         <input
//           type="string"
//           value={age}
//           onChange={(e) => setAge(e.target.value)}
//           placeholder="سن خود را وارد کنید"
//         />
//         {errors.age && <p>{errors.age}</p>}
//       </div>
//       <div>
//         <label>
//            آدرس 
//         </label>
//         <input
//           type="string"
//           value={address}
//           onChange={(e) => setAddress(e.target.value)}
//           placeholder="آدرس خود را وارد کنید"
//         />
//         {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
//       </div>
//       <div>
//         <div>
//           <input
//             id="remember-me"
//             name="remember-me"
//             type="checkbox"
//           />مرا به خاطر بسپار
//         </div>
//       </div>
//       <button 
//         type="submit"
//       > ورود
//       </button>
//     </form>
//   );
// };

// export default LoginForm;
import React, { useState } from "react";
import './LoginForm.css'
interface User {
  username: string;
  age: string;
  address: string;
}

const LoginForm: React.FC = () => {
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [errors, setErrors] = useState({
    username: "",
    age: "",
    address: "",
  });

  const [users, setUsers] = useState<User[]>([]);
  const [showTable, setShowTable] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      username: username.length === 0 ? "نام الزامی است" : "",
      age: age.length === 0 ? "سن الزامی است" : "",
      address: address.length === 0 ? "آدرس الزامی است" : "",
    };
    setErrors(newErrors);

    if (!newErrors.username && !newErrors.age && !newErrors.address) {
      setUsers([...users, { username, age, address }]);
      setShowTable(true);
      setUsername("");
      setAge("");
      setAddress("");
    }
  };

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

          <div>
            <label>سن</label>
            <input
              type="text"
              className="inp"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="سن خود را وارد کنید"
            />
            {errors.age && <p>{errors.age}</p>}
          </div>

          <div>
            <label>آدرس</label>
            <input
              type="text"
              className="inp"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="آدرس خود را وارد کنید"
            />
            {errors.address && <p>{errors.address}</p>}
          </div>
          <input 
          type="checkbox" />مرا به خاطر بسپار
          <a href="#"></a>
          <button type="submit">ورود</button>
        </form>
      ) : (
        <table border={1} cellPadding={10}>
          <thead>
            <tr>
              <th>نام</th>
              <th>سن</th>
              <th>آدرس</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={idx}>
                <td>{user.username}</td>
                <td>{user.age}</td>
                <td>{user.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default LoginForm;
