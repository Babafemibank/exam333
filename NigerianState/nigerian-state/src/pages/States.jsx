// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { api } from "../utils/api";

// function States() {
//   const navigate = useNavigate();
//   const [profileData, setProfileData] = useState(null);
//   const [contacts, setContacts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [newContact, setNewContact] = useState({
//     name: "",
//     capital: "",
//     region: "",
//     slogan: "",
//     population: "",
//     landmarks: "",
//   });

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const data = await api.get("/profile");
//         setProfileData(data);
//       } catch (err) {
//         if (err.message.includes("401")) {
//           alert("Session expired, please login again");
//           localStorage.removeItem("token");
//           navigate("/login");
//         }
//         setError(err.message);
//       }
//     };

//     const fetchContacts = async () => {
//       try {
//         const res = await api.getStates();
//         console.log("Fetched contacts:", res);
//         setContacts(res.data || []);
//       } catch (err) {
//         console.error("Error fetching contacts:", err);
//         setError("Failed to load contacts");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProfile();
//     fetchContacts();
//   }, [navigate]);
// }

// if (loading) {
//   return (
//     <div>
//       <h2>Loading Dashboard...</h2>
//     </div>
//   );
// }

// return (
//   <div>
//     <h2>States</h2>

//     <div>{profileData && <p>{profileData.message}</p>}</div>

//     {error && <div>{error}</div>}

//     <div style={{ marginBottom: "2rem" }}>
//       <h3>Contacts ({contacts.length})</h3>
//       {contacts.length === 0 ? (
//         <p
//           style={{
//             padding: "2rem",
//             textAlign: "center",
//             backgroundColor: "#f8f9fa",
//             borderRadius: "5px",
//           }}
//         >
//           No states found
//         </p>
//       ) : (
//         <table>
//           <thead>
//             <tr>
//               <th>States</th>
//               <th>Capital</th>
//               <th>Region</th>
//               <th>Slogan</th>
//               <th>Population</th>
//               <th>Landmarks</th>
//             </tr>
//           </thead>
//           <tbody>
//             {contacts.map((contact, index) =>
//               editId === contact.id ? (
//                 <tr key={contact.id} style={{ backgroundColor: "#fff3cd" }}>
//                   {["name", "email", "phone", "address", "website"].map(
//                     (field) => (
//                       <td
//                         key={field}
//                         style={{
//                           padding: "0.5rem",
//                           borderBottom: "1px solid #dee2e6",
//                         }}
//                       >
//                         <input
//                           value={editContact[field]}
//                           onChange={(e) =>
//                             setEditContact({
//                               ...editContact,
//                               [field]: e.target.value,
//                             })
//                           }
//                           style={{
//                             width: "100%",
//                             padding: "0.25rem",
//                             border: "1px solid #ced4da",
//                             borderRadius: "3px",
//                           }}
//                         />
//                       </td>
//                     )
//                   )}
//                   <td
//                     style={{
//                       padding: "0.5rem",
//                       borderBottom: "1px solid #dee2e6",
//                     }}
//                   ></td>
//                 </tr>
//               ) : (
//                 <tr key={contact.id}>
//                   <td>{contact.name}</td>
//                   <td>{contact.capital}</td>
//                   <td>{contact.region}</td>
//                   <td>{contact.slogan}</td>
//                   <td>{contact.population}</td>
//                   <td>{contact.landmarks}</td>
//                 </tr>
//               )
//             )}
//           </tbody>
//         </table>
//       )}
//     </div>
//   </div>
// );

// export default States;
import React from 'react'

const States = () => {
  return (
    <div>
      <table>
        <th>
            <td>States</td>
            <td>Capital</td>
            <td>Region</td>
            <td>Slogan</td>
            <td>Population</td>
            <td>Landmarks</td>
        </th>
      </table>
    </div>
  )
}

export default States
