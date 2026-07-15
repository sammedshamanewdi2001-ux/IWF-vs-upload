// // import React, { useState, useEffect } from "react";
// // import lefthand from "../../assets/authencation/LeftHand.png";
// // import righthand from "../../assets/authencation/RightHand.png";
// // import logo from "../../assets/authencation/Logo.png";
// // import Robotichead from "../../assets/authencation/RoboticHead.png";
// // import { Mail, Lock, Eye, EyeOff } from "lucide-react";
// // import toast, { Toaster } from "react-hot-toast";
// // import { useNavigate } from "react-router-dom";
//   //  import api from "../../utils/axiosConfig";

// // export default function LoginPage() {
// //   const [showEmail, setShowEmail] = useState(false);
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [remember, setRemember] = useState(false);
// //   const [errors, setErrors] = useState({});
// //   const navigate = useNavigate();

// //   const hasInput = email || password;

// //   useEffect(() => {
// //     const savedEmail = localStorage.getItem("rememberEmail");
// //     if (savedEmail) {
// //       setEmail(savedEmail);
// //       setRemember(true);
// //     }
// //   }, []);

// //   const validate = () => {
// //     let newErrors = {};

// //     if (!email) {
// //       toast.error("Email is required");
// //       newErrors.email = "Email is required";
// //     } else if (!/^[A-Z0-9._%+-]+@gmail\.com$/i.test(email)) {
// //       toast.error("Enter valid email");
// //       newErrors.email = "Enter valid email";
// //     }

// //     if (
// //       !password ||
// //       password.length < 8 ||
// //       !/[A-Z]/.test(password) ||
// //       !/[a-z]/.test(password) ||
// //       !/[0-9]/.test(password) ||
// //       !/[!@#$%^&*]/.test(password)
// //     ) {
// //       toast.error(
// //         "Password must be at least 8 characters with uppercase, lowercase, number, and special character"
// //       );
// //       newErrors.password = "Password is Incorrect";
// //     }

// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// const handleSubmit = async (e) => {
//   e.preventDefault();

//   console.log("LOGIN STARTED");

//   if (!validate()) return;

//   try {
//     const response = await api.post(
//       "/auth/login",
//       {
//         email: email.toLowerCase().trim(),
//         password: password.trim(),
//       },
//       {
//         withCredentials: true,
//       }
//     );

//     console.log("LOGIN RESPONSE:", response.data);

//     if (remember) {
//       localStorage.setItem("rememberEmail", email);
//     } else {
//       localStorage.removeItem("rememberEmail");
//     }

//     toast.success("Login Successfully");

//     setTimeout(() => {
//       navigate("/dashboard");
//     }, 1000);

//   } catch (error) {
//     console.log("LOGIN ERROR:", error);

//     toast.error(
//       error.response?.data?.detail || "Login failed"
//     );
//   }
// };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">

// //       <Toaster position="top-right" />

// //       <div
// //         className={`absolute inset-0 transition-all duration-500 ${
// //           hasInput ? "bg-gray-200" : "bg-white"
// //         }`}
// //       />

// //       <div className="absolute top-4 left-4 flex items-center gap-2 z-20">
// //         <img src={logo} className="w-[40px] md:w-[50px] 2xl:w-[90px]" />
// //         <h2 className="text-sm md:text-lg 2xl:text-4xl font-semibold">
// //           Support Hub
// //         </h2>
// //       </div>

// //       <div className="hidden lg:block absolute left-[-10px] top-1/2 -translate-y-1/2 opacity-90">
// //         <img src={righthand} className="w-[250px] xl:w-[350px] 2xl:w-[700px]" />
// //       </div>

// //       <div className="hidden lg:block absolute right-[-0px] top-1/2 -translate-y-1/2 opacity-90 rotate-[-20deg]">
// //         <img src={lefthand} className="w-[230px] xl:w-[330px] pt-20 2xl:w-[680px]" />
// //       </div>

// //       <img
// //         src={Robotichead}
// //         className="absolute bottom-[-20px] left-1/2 -translate-x-1/2
// //         w-[280px] sm:w-[200px] md:w-[260px] xl:w-[280px] 2xl:w-[580px]"
// //       />

// //       <form onSubmit={handleSubmit}>

// //         className="relative z-20 w-full 
// //         max-w-[380px] sm:max-w-[450px] md:max-w-[450px] 
// //         xl:max-w-[600px] 2xl:max-w-[800px]
// //         border border-white/30
// //         rounded-2xl md:rounded-3xl
// //         p-5 sm:p-6 md:p-8 xl:p-10 2xl:p-12 shadow-2xl"

// //         <h2 className="text-center text-2xl sm:text-2xl md:text-3xl xl:text-5xl font-bold text-gray-700">
// //           Welcome Back
// //         </h2>

// //         <p className="text-center text-sm sm:text-base md:text-lg xl:text-xl text-gray-900 mt-2 mb-6">
// //           Login to Support Hub
// //         </p>

// //         {/* Email */}
// //         <label className="text-sm md:text-base xl:text-lg">Email</label>
// //         <div className="flex items-center border rounded-full px-3 md:px-4 py-2 border border-gray-400 md:py-3 mt-2 mb-2">
// //           <Mail size={18} className="text-[#899CC9] mr-2 " />
// //           <input
// //             type="email"   
// //             value={email}
// //             onChange={(e) => setEmail(e.target.value)}
// //             placeholder="Enter your email"
// //             className="w-full bg-transparent outline-none text-sm md:text-base xl:text-lg"
// //           />

// //         </div>

// //         {errors.email && (
// //           <p className="text-red-600 flex gap-2 items-center text-sm truncate">
// //             <span className="w-4 h-4 flex items-center justify-center bg-red-600 text-white rounded-full text-sm">
// //               !
// //             </span>
// //             {errors.email}
// //           </p>
// //         )}

// //         {/* Password */}
// //         <label className="mt-3 block text-sm md:text-base xl:text-lg">
// //           Password
// //         </label>

// //         <div className="flex items-center text-black rounded-full px-3 md:px-4 py-2 md:py-3 mt-2 mb-2 border border-gray-400">
// //           <Lock size={18} className="text-[#899CC9] mr-2" />

// //           <input
// //             type={showPassword ? "text" : "password"}
// //             value={password}
// //             onChange={(e) => setPassword(e.target.value)}
// //             placeholder="Enter your password"
// //             autoComplete="new-password"
// //             className="w-full bg-transparent outline-none text-sm md:text-base xl:text-lg appearance-none"
// //           />

// //           <button
// //              type="submit"
// //              onClick={() => console.log("BUTTON CLICKED")}
// //              className="w-full mt-4 py-2 md:py-3 xl:py-4 text-sm md:text-base xl:text-lg rounded-xl text-white"
// //              style={{
// //                background:
// //                  "linear-gradient(90deg, #2B7FFF 0%, #4F39F6 100%)",
// //               }}
// //            >
// //              Login
// //            </button>
// //         </div>

// //         {errors.password && (
// //           <p className="text-red-600 flex gap-2 items-center text-sm truncate">
// //             <span className="w-4 h-4 flex items-center justify-center bg-red-600 text-white rounded-full text-sm">
// //               !
// //             </span>
// //             {errors.password}
// //           </p>
// //         )}

// //         <div className="flex justify-between mt-3 text-xs sm:text-sm md:text-base">
// //           <label>
// //             <input
// //               type="checkbox"
// //               checked={remember}
// //               onChange={() => setRemember(!remember)}
// //             />{" "}
// //             Remember me
// //           </label>

// //           <span
// //             onClick={() => navigate("/forgot-password")}
// //             className="text-blue-700 cursor-pointer hover:underline"
// //           >
// //             Forgot Password?
// //           </span>
// //         </div>

// //         <button
// //           type="submit"
// //           className="w-full mt-4 py-2 md:py-3 xl:py-4 
// //           text-sm md:text-base xl:text-lg rounded-xl text-white"
// //           style={{
// //             background:
// //               "linear-gradient(90deg, #2B7FFF 0%, #4F39F6 100%)",
// //           }}
// //         >
// //           Login
// //         </button>

// //         <div className="flex items-center gap-3 my-3">
// //           <div className="flex-1 h-[1px] bg-black"></div>
// //           <span className="text-black text-lg">Or continue with</span>
// //           <div className="flex-1 h-[1px] bg-black"></div>
// //         </div>

// //        <div className="flex justify-center  gap-6">

// //           <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 bg-white shadow cursor-pointer hover:scale-105 duration-200">
// //             <svg width="20" height="20" viewBox="0 0 48 48">
// //               <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.2 3.6l6.85-6.85C35.64 2.4 30.2 0 24 0 14.61 0 6.48 5.48 2.53 13.44l7.98 6.2C12.37 13.2 17.74 9.5 24 9.5z" />
// //               <path fill="#4285F4" d="M46.1 24.5c0-1.64-.15-3.2-.42-4.7H24v9h12.4c-.53 2.84-2.1 5.24-4.5 6.84l7 5.45c4.1-3.8 6.5-9.4 6.5-16.6z" />
// //               <path fill="#FBBC05" d="M10.5 28.6a14.5 14.5 0 010-9.2l-7.98-6.2a24 24 0 000 21.6l7.98-6.2z" />
// //               <path fill="#34A853" d="M24 48c6.2 0 11.4-2.04 15.2-5.56l-7-5.45c-2 1.34-4.6 2.14-8.2 2.14-6.26 0-11.63-3.7-13.5-9.14l-7.98 6.2C6.48 42.52 14.61 48 24 48z" />
// //             </svg>
// //           </div>

// //           <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 bg-white shadow cursor-pointer hover:scale-105 duration-200">
// //             <svg width="20" height="20" viewBox="0 0 24 24" fill="black">
// //               <path d="M16.365 1.43c0 1.14-.465 2.23-1.2 3.02-.78.84-2.07 1.48-3.24 1.38-.15-1.08.39-2.24 1.14-3.03.78-.84 2.13-1.45 3.3-1.37zM21.32 17.09c-.58 1.3-.85 1.88-1.6 3.05-1.05 1.66-2.53 3.73-4.37 3.75-1.63.02-2.05-1.06-4.28-1.05-2.23.01-2.7 1.07-4.33 1.05-1.83-.02-3.25-1.88-4.3-3.54-2.95-4.63-3.25-10.06-1.44-12.9 1.28-2.02 3.3-3.2 5.2-3.2 1.94 0 3.16 1.07 4.77 1.07 1.56 0 2.5-1.07 4.75-1.07 1.7 0 3.5.92 4.78 2.5-4.22 2.3-3.54 8.34.82 10.34z" />
// //             </svg>
// //           </div>

// //           <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 bg-white shadow cursor-pointer hover:scale-105 duration-200">
// //             <svg width="20" height="20" viewBox="0 0 24 24">
// //               <rect width="10" height="10" fill="#F25022" />
// //               <rect x="12" width="10" height="10" fill="#7FBA00" />
// //               <rect y="12" width="10" height="10" fill="#00A4EF" />
// //               <rect x="12" y="12" width="10" height="10" fill="#FFB900" />
// //             </svg>
// //           </div>
// //  </div>
// //       </form>
// //     </div>
// //   );
// // }



// import React, { useState, useEffect } from "react";
// import lefthand from "../../assets/authencation/LeftHand.png";
// import righthand from "../../assets/authencation/RightHand.png";
// import logo from "../../assets/authencation/Logo.png";
// import Robotichead from "../../assets/authencation/RoboticHead.png";
// import { Mail, Lock, Eye, EyeOff } from "lucide-react";
// import toast, { Toaster } from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import api from "../../utils/axiosConfig";

// export default function LoginPage() {
//   const [showEmail, setShowEmail] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [remember, setRemember] = useState(false);
//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate();

//   const hasInput = email || password;

//   useEffect(() => {
//     const savedEmail = localStorage.getItem("rememberEmail");
//     if (savedEmail) {
//       setEmail(savedEmail);
//       setRemember(true);
//     }
//   }, []);

//   const validate = () => {
//     let newErrors = {};

//     if (!email) {
//       toast.error("Email is required");
//       newErrors.email = "Email is required";
//     } else if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
//       toast.error("Enter valid email");
//       newErrors.email = "Enter valid email";
//     }

//     if (
//       !password ||
//       password.length < 8 ||
//       !/[A-Z]/.test(password) ||
//       !/[a-z]/.test(password) ||
//       !/[0-9]/.test(password) ||
//       !/[!@#$%^&*]/.test(password)
//     ) {
//       toast.error(
//         "Password must be at least 8 characters with uppercase, lowercase, number, and special character"
//       );
//       newErrors.password = "Password is Incorrect";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//  const handleSubmit = async (e) => {
//   e.preventDefault();

//   console.log("LOGIN STARTED");

//   if (!validate()) return;

//   try {
//     const response = await api.post(
//       "/auth/login",
//       {
//         email: email.toLowerCase().trim(),
//         password: password.trim(),
//       },
//       {
//         withCredentials: true,
//       }
//     );

//     console.log("LOGIN RESPONSE:", response.data);

//     if (remember) {
//       localStorage.setItem("rememberEmail", email);
//     } else {
//       localStorage.removeItem("rememberEmail");
//     }

//     toast.success("Login Successfully");

//     setTimeout(() => {
//       navigate("/dashboard");
//     }, 1000);

//   } catch (error) {
//     console.log("LOGIN ERROR:", error);

//     toast.error(
//       error.response?.data?.detail || "Login failed"
//     );
//   }
// };
//   return (
//     <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">

//       <Toaster position="top-right" />

//       <div
//         className={`absolute inset-0 transition-all duration-500 ${
//           hasInput ? "bg-gray-200" : "bg-white"
//         }`}
//       />

//       <div className="absolute top-4 left-4 flex items-center gap-2 z-20">
//         <img src={logo} className="w-[40px] md:w-[50px] 2xl:w-[90px]" />
//         <h2 className="text-sm md:text-lg 2xl:text-4xl font-semibold">
//           Support Hub
//         </h2>
//       </div>

//       <div className="hidden lg:block absolute left-[-10px] top-1/2 -translate-y-1/2 opacity-90">
//         <img src={righthand} className="w-[250px] xl:w-[350px] 2xl:w-[700px]" />
//       </div>

//       <div className="hidden lg:block absolute right-[-0px] top-1/2 -translate-y-1/2 opacity-90 rotate-[-20deg]">
//         <img src={lefthand} className="w-[230px] xl:w-[330px] pt-20 2xl:w-[680px]" />
//       </div>

//       <img
//   src={Robotichead}
//   className={`absolute left-1/2 -translate-x-1/2 transition-all duration-500
//   ${
//     hasInput
//       ? "bottom-[-20px] w-[280px] sm:w-[260px] md:w-[300px] xl:w-[350px] 2xl:w-[580px]"
//       : "bottom-[-120px] w-[220px] sm:w-[200px] md:w-[220px] xl:w-[250px] 2xl:w-[400px] opacity-80"
//   }`}
// />

//       <form
//         onSubmit={handleSubmit}
//         className="relative z-20 w-full 
//         max-w-[380px] sm:max-w-[450px] md:max-w-[450px] 
//         xl:max-w-[600px] 2xl:max-w-[800px]
//         border border-white/30
//         rounded-2xl md:rounded-3xl
//         p-5 sm:p-6 md:p-8 xl:p-10 2xl:p-12 shadow-2xl"
//       >
//         <h2 className="text-center text-2xl sm:text-2xl md:text-3xl xl:text-5xl font-bold text-gray-700">
//           Welcome Back
//         </h2>

//         <p className="text-center text-sm sm:text-base md:text-lg xl:text-xl text-gray-900 mt-2 mb-6">
//           Login to Support Hub
//         </p>

//         {/* Email */}
//         <label className="text-sm md:text-base xl:text-lg">Email</label>
//         <div className="flex items-center border rounded-full px-3 md:px-4 py-2 border border-gray-400 md:py-3 mt-2 mb-2">
//           <Mail size={18} className="text-[#899CC9] mr-2 " />
//           <input
//             type="email"   
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             className="w-full bg-transparent outline-none text-sm md:text-base xl:text-lg"
//           />

//         </div>

//         {errors.email && (
//           <p className="text-red-600 flex gap-2 items-center text-sm truncate">
//             <span className="w-4 h-4 flex items-center justify-center bg-red-600 text-white rounded-full text-sm">
//               !
//             </span>
//             {errors.email}
//           </p>
//         )}

//         {/* Password */}
//         <label className="mt-3 block text-sm md:text-base xl:text-lg">
//           Password
//         </label>

//         <div className="flex items-center text-black rounded-full px-3 md:px-4 py-2 md:py-3 mt-2 mb-2 border border-gray-400">
//           <Lock size={18} className="text-[#899CC9] mr-2" />

//           <input
//             type={showPassword ? "text" : "password"}
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             autoComplete="new-password"
//             className="w-full bg-transparent outline-none text-sm md:text-base xl:text-lg appearance-none"
//           />

//           <button
//             type="button"
//             onClick={() => setShowPassword(!showPassword)}
//             className="text-[#899CC9] ml-2 flex items-center"
//           >
//             {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
//           </button>
//         </div>

//         {errors.password && (
//           <p className="text-red-600 flex gap-2 items-center text-sm truncate">
//             <span className="w-4 h-4 flex items-center justify-center bg-red-600 text-white rounded-full text-sm">
//               !
//             </span>
//             {errors.password}
//           </p>
//         )}

//         <div className="flex justify-between mt-3 text-xs sm:text-sm md:text-base">
//           <label>
//             <input
//               type="checkbox"
//               checked={remember}
//               onChange={() => setRemember(!remember)}
//             />{" "}
//             Remember me
//           </label>

//           <span
//             onClick={() => navigate("/forgot-password")}
//             className="text-blue-700 cursor-pointer hover:underline"
//           >
//             Forgot Password?
//           </span>
//         </div>

//         <button
//           type="submit"
//           className="w-full mt-4 py-2 md:py-3 xl:py-4 
//           text-sm md:text-base xl:text-lg rounded-xl text-white"
//           style={{
//             background:
//               "linear-gradient(90deg, #2B7FFF 0%, #4F39F6 100%)",
//           }}
//         >
//           Login
//         </button>

//         <div className="flex items-center gap-3 my-3">
//           <div className="flex-1 h-[1px] bg-black"></div>
//           <span className="text-black text-lg">Or continue with</span>
//           <div className="flex-1 h-[1px] bg-black"></div>
//         </div>

//        <div className="flex justify-center  gap-6">

//           <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 bg-white shadow cursor-pointer hover:scale-105 duration-200">
//             <svg width="20" height="20" viewBox="0 0 48 48">
//               <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.2 3.6l6.85-6.85C35.64 2.4 30.2 0 24 0 14.61 0 6.48 5.48 2.53 13.44l7.98 6.2C12.37 13.2 17.74 9.5 24 9.5z" />
//               <path fill="#4285F4" d="M46.1 24.5c0-1.64-.15-3.2-.42-4.7H24v9h12.4c-.53 2.84-2.1 5.24-4.5 6.84l7 5.45c4.1-3.8 6.5-9.4 6.5-16.6z" />
//               <path fill="#FBBC05" d="M10.5 28.6a14.5 14.5 0 010-9.2l-7.98-6.2a24 24 0 000 21.6l7.98-6.2z" />
//               <path fill="#34A853" d="M24 48c6.2 0 11.4-2.04 15.2-5.56l-7-5.45c-2 1.34-4.6 2.14-8.2 2.14-6.26 0-11.63-3.7-13.5-9.14l-7.98 6.2C6.48 42.52 14.61 48 24 48z" />
//             </svg>
//           </div>

//           <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 bg-white shadow cursor-pointer hover:scale-105 duration-200">
//             <svg width="20" height="20" viewBox="0 0 24 24" fill="black">
//               <path d="M16.365 1.43c0 1.14-.465 2.23-1.2 3.02-.78.84-2.07 1.48-3.24 1.38-.15-1.08.39-2.24 1.14-3.03.78-.84 2.13-1.45 3.3-1.37zM21.32 17.09c-.58 1.3-.85 1.88-1.6 3.05-1.05 1.66-2.53 3.73-4.37 3.75-1.63.02-2.05-1.06-4.28-1.05-2.23.01-2.7 1.07-4.33 1.05-1.83-.02-3.25-1.88-4.3-3.54-2.95-4.63-3.25-10.06-1.44-12.9 1.28-2.02 3.3-3.2 5.2-3.2 1.94 0 3.16 1.07 4.77 1.07 1.56 0 2.5-1.07 4.75-1.07 1.7 0 3.5.92 4.78 2.5-4.22 2.3-3.54 8.34.82 10.34z" />
//             </svg>
//           </div>

//           <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 bg-white shadow cursor-pointer hover:scale-105 duration-200">
//             <svg width="20" height="20" viewBox="0 0 24 24">
//               <rect width="10" height="10" fill="#F25022" />
//               <rect x="12" width="10" height="10" fill="#7FBA00" />
//               <rect y="12" width="10" height="10" fill="#00A4EF" />
//               <rect x="12" y="12" width="10" height="10" fill="#FFB900" />
//             </svg>
//           </div>
//  </div>
//       </form>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import lefthand from "../../assets/authencation/LeftHand.png";
import righthand from "../../assets/authencation/RightHand.png";
import logo from "../../assets/authencation/Logo.png";
import Robotichead from "../../assets/authencation/RoboticHead.png";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axiosConfig";

export default function LoginPage() {
  const [showEmail, setShowEmail] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const hasInput = email || password;

  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberEmail");

    if (savedEmail) {
      setEmail(savedEmail);
      setRemember(true);
    }
  }, []);

  const validate = () => {
    let newErrors = {};

    if (!email) {
      toast.error("Email is required");
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
      toast.error("Enter valid email");
      newErrors.email = "Enter valid email";
    }

    if (
      !password ||
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password) ||
      !/[!@#$%^&*]/.test(password)
    ) {
      toast.error(
        "Password must be at least 8 characters with uppercase, lowercase, number, and special character"
      );

      newErrors.password = "Password is Incorrect";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ✅ UPDATED LOGIN FUNCTION
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("LOGIN STARTED");

    if (!validate()) return;

    try {
      const response = await api.post(
        "/auth/login",
        {
          email: email.toLowerCase().trim(),
          password: password.trim(),
        },
        {
          withCredentials: true,
        }
      );

      console.log("LOGIN RESPONSE:", response.data);

      // ✅ STORE USER DATA
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      // ✅ REMEMBER EMAIL
      if (remember) {
        localStorage.setItem("rememberEmail", email);
      } else {
        localStorage.removeItem("rememberEmail");
      }

      toast.success("Login Successfully");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);

    } catch (error) {
      console.log("LOGIN ERROR:", error);

      toast.error(
        error.response?.data?.detail || "Login failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">

      <Toaster position="top-right" />

      <div
        className={`absolute inset-0 transition-all duration-500 ${hasInput ? "bg-gray-200" : "bg-white"
          }`}
      />

      {/* LOGO */}
      <div className="absolute top-4 left-4 flex items-center gap-2 z-20">
        <img
          src={logo}
          className="w-[40px] md:w-[50px] 2xl:w-[90px]"
        />

        <h2 className="text-sm md:text-lg 2xl:text-4xl font-semibold">
          Support Hub
        </h2>
      </div>

      {/* LEFT HAND */}
      <div className="hidden lg:block absolute left-[-10px] top-1/2 -translate-y-1/2 opacity-90">
        <img
          src={righthand}
          className="w-[250px] xl:w-[350px] 2xl:w-[700px]"
        />
      </div>

      {/* RIGHT HAND */}
      <div className="hidden lg:block absolute right-[-0px] top-1/2 -translate-y-1/2 opacity-90 rotate-[-20deg]">
        <img
          src={lefthand}
          className="w-[230px] xl:w-[330px] pt-20 2xl:w-[680px]"
        />
      </div>

      {/* ROBOT */}
      <img
        src={Robotichead}
        className={`absolute left-1/2 -translate-x-1/2 transition-all duration-500
        ${hasInput
            ? "bottom-[-20px] w-[280px] sm:w-[260px] md:w-[300px] xl:w-[350px] 2xl:w-[580px]"
            : "bottom-[-120px] w-[220px] sm:w-[200px] md:w-[220px] xl:w-[250px] 2xl:w-[400px] opacity-80"
          }`}
      />

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="
          relative z-20 w-full 
          max-w-[380px] sm:max-w-[450px] md:max-w-[450px] 
          xl:max-w-[600px] 2xl:max-w-[800px]
          border border-white/30
          rounded-2xl md:rounded-3xl
          p-5 sm:p-6 md:p-8 xl:p-10 2xl:p-12 shadow-2xl
        "
      >

        <h2 className="text-center text-2xl sm:text-2xl md:text-3xl xl:text-5xl font-bold text-gray-700">
          Welcome Back
        </h2>

        <p className="text-center text-sm sm:text-base md:text-lg xl:text-xl text-gray-900 mt-2 mb-6">
          Login to Support Hub
        </p>

        {/* EMAIL */}
        <label className="text-sm md:text-base xl:text-lg">
          Email
        </label>

        <div className="flex items-center border rounded-full px-3 md:px-4 py-2 border border-gray-400 md:py-3 mt-2 mb-2">

          <Mail size={18} className="text-[#899CC9] mr-2 " />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full bg-transparent outline-none text-sm md:text-base xl:text-lg"
          />

        </div>

        {errors.email && (
          <p className="text-red-600 flex gap-2 items-center text-sm truncate">
            <span className="w-4 h-4 flex items-center justify-center bg-red-600 text-white rounded-full text-sm">
              !
            </span>

            {errors.email}
          </p>
        )}

        {/* PASSWORD */}
        <label className="mt-3 block text-sm md:text-base xl:text-lg">
          Password
        </label>

        <div className="flex items-center text-black rounded-full px-3 md:px-4 py-2 md:py-3 mt-2 mb-2 border border-gray-400">

          <Lock size={18} className="text-[#899CC9] mr-2" />

          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="new-password"
            className="w-full bg-transparent outline-none text-sm md:text-base xl:text-lg appearance-none"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-[#899CC9] ml-2 flex items-center"
          >
            {showPassword ? (
              <Eye size={18} />
            ) : (
              <EyeOff size={18} />
            )}
          </button>

        </div>

        {errors.password && (
          <p className="text-red-600 flex gap-2 items-center text-sm truncate">

            <span className="w-4 h-4 flex items-center justify-center bg-red-600 text-white rounded-full text-sm">
              !
            </span>

            {errors.password}
          </p>
        )}

        {/* REMEMBER + FORGOT */}
        <div className="flex justify-between mt-3 text-xs sm:text-sm md:text-base">

          <label>
            <input
              type="checkbox"
              checked={remember}
              onChange={() => setRemember(!remember)}
            />{" "}
            Remember me
          </label>

          <span
            onClick={() => navigate("/forgot-password")}
            className="text-blue-700 cursor-pointer hover:underline"
          >
            Forgot Password?
          </span>

        </div>

        {/* LOGIN BUTTON */}
        <button
          type="submit"
          className="
            w-full mt-4 py-2 md:py-3 xl:py-4 
            text-sm md:text-base xl:text-lg 
            rounded-xl text-white
          "
          style={{
            background:
              "linear-gradient(90deg, #2B7FFF 0%, #4F39F6 100%)",
          }}
        >
          Login
        </button>

        {/* DIVIDER */}
        <div className="flex items-center gap-3 my-3">

          <div className="flex-1 h-[1px] bg-black"></div>

          <span className="text-black text-lg">
            Or continue with
          </span>

          <div className="flex-1 h-[1px] bg-black"></div>

        </div>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center gap-6">

          {/* GOOGLE */}
          <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 bg-white shadow cursor-pointer hover:scale-105 duration-200">
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.2 3.6l6.85-6.85C35.64 2.4 30.2 0 24 0 14.61 0 6.48 5.48 2.53 13.44l7.98 6.2C12.37 13.2 17.74 9.5 24 9.5z" />
              <path fill="#4285F4" d="M46.1 24.5c0-1.64-.15-3.2-.42-4.7H24v9h12.4c-.53 2.84-2.1 5.24-4.5 6.84l7 5.45c4.1-3.8 6.5-9.4 6.5-16.6z" />
              <path fill="#FBBC05" d="M10.5 28.6a14.5 14.5 0 010-9.2l-7.98-6.2a24 24 0 000 21.6l7.98-6.2z" />
              <path fill="#34A853" d="M24 48c6.2 0 11.4-2.04 15.2-5.56l-7-5.45c-2 1.34-4.6 2.14-8.2 2.14-6.26 0-11.63-3.7-13.5-9.14l-7.98 6.2C6.48 42.52 14.61 48 24 48z" />
            </svg>
          </div>

          {/* APPLE */}
          <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 bg-white shadow cursor-pointer hover:scale-105 duration-200">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="black">
              <path d="M16.365 1.43c0 1.14-.465 2.23-1.2 3.02-.78.84-2.07 1.48-3.24 1.38-.15-1.08.39-2.24 1.14-3.03.78-.84 2.13-1.45 3.3-1.37zM21.32 17.09c-.58 1.3-.85 1.88-1.6 3.05-1.05 1.66-2.53 3.73-4.37 3.75-1.63.02-2.05-1.06-4.28-1.05-2.23.01-2.7 1.07-4.33 1.05-1.83-.02-3.25-1.88-4.3-3.54-2.95-4.63-3.25-10.06-1.44-12.9 1.28-2.02 3.3-3.2 5.2-3.2 1.94 0 3.16 1.07 4.77 1.07 1.56 0 2.5-1.07 4.75-1.07 1.7 0 3.5.92 4.78 2.5-4.22 2.3-3.54 8.34.82 10.34z" />
            </svg>
          </div>

          {/* MICROSOFT */}
          <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 bg-white shadow cursor-pointer hover:scale-105 duration-200">
            <svg width="20" height="20" viewBox="0 0 24 24">
              <rect width="10" height="10" fill="#F25022" />
              <rect x="12" width="10" height="10" fill="#7FBA00" />
              <rect y="12" width="10" height="10" fill="#00A4EF" />
              <rect x="12" y="12" width="10" height="10" fill="#FFB900" />
            </svg>
          </div>

        </div>

      </form>
    </div>
  );
}