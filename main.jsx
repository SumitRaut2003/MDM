import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import Todo from "./todo.jsx";

// class Welcome extends React.Component {
//   render() {
//     return <h1>This is class component in React</h1>;
//   }
// }
// function Hello() {
//   return <h2>This is hello component </h2>;
// }
// const Greet = () => {
//   return (
//     <>
//       <h1>This is Greet Component </h1>
//       <Hello />
//     </>
//   );
// };
// class Sumit extends React.Component {
//   render() {
//     return <h2>This is inside Sumit Class</h2>;
//   }
// }
// class Welcome extends React.Component {
//   render() {
//     return (
//       <>
//         <h1>This is class component in React</h1>;
//         <Sumit />
//       </>
//     );
//   }
// }
// function MobileList() {
//   const mobiles = ["Samsung", "vivo", "OnePlus", "Apple"];
//   return (
//     <>
//       <h1>My Mobiles</h1>
//       <ul>
//         {mobiles.map((mobile) => (
//           <li>I have a {mobile}</li>
//         ))}
//       </ul>
//     </>
//   );
// }
//using ID
// function MobileList() {
//   const mobiles = [
//     { id: 101, brand: "Samsung" },
//     { id: 102, brand: "OnePlus" },
//     { id: 103, brand: "Apple" },
//   ];
//   return (
//     <>
//       <h1>My Mobiles</h1>
//       <ul>
//         {mobiles.map((mobile) => (
//           <li key={mobile.id}>I have a {mobile.brand}</li>
//         ))}
//       </ul>
//     </>
//   );
// }
// using array index as a key
// function MobileList() {
//   const mobiles = ["Samsung", "vivo", "OnePlus", "Apple"];
//   return (
//     <>
//       <h1>My Mobiles</h1>
//       <ul>
//         {mobiles.map((mobile, index) => (
//           <li key={index}>I have a {mobile}</li>
//         ))}
//       </ul>
//     </>
//   );
// }

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  //   <BrowserRouter>
  //     <App />
  //   </BrowserRouter>
  // </StrictMode>,
  <Todo />,
);
