// import { useState, useRef, useEffect } from "react";
// import api from "../../../utils/axiosConfig";
// import settingProfile from "../../../assets/dashboard/setting-profile.jpg";

// export default function ProfileSettings() {
//     const [image, setImage] = useState(null);
//     const fileRef = useRef();

//     const [form, setForm] = useState({
//         full_name: "",
//         email: "",
//         role: "",
//         department: "",
//         contact: "",
//     });
//     useEffect(() => {
//         fetchProfile();
//     }, []);

//     const fetchProfile = async () => {
//         try {
//             const storedUser = JSON.parse(localStorage.getItem("user"));

//             if (!storedUser?.id) return;

//             const response = await api.get(`/users/${storedUser.id}`);

//             const user = response.data;

//             setForm({
//                 full_name: user.full_name || "",
//                 email: user.email || "",
//                 role: user.role || "",
//                 department: user.department || "",
//                 contact: user.contact || "",
//             });

//             if (user.profile_pic) {
//                 setImage(`http://localhost:8000/${user.profile_pic}`);
//             }

//         } catch (error) {
//             console.log("PROFILE FETCH ERROR:", error);
//         }
//     };

//     const handleUpload = (e) => {
//         const file = e.target.files[0];
//         if (file) setImage(URL.createObjectURL(file));
//     };


//     const handleRemove = () => setImage(null);

//     const handleSave = async () => {
//         try {
//             const formData = new FormData();

//             if (fileRef.current?.files[0]) {
//                 formData.append("file", fileRef.current.files[0]);

//                 await api.put(
//                     "/users/upload-profile-pic",
//                     formData,
//                     {
//                         headers: {
//                             "Content-Type": "multipart/form-data",
//                         },
//                     }
//                 );
//             }

//             await api.put("/users/profile", null, {
//                 params: {
//                     full_name: form.full_name,
//                     email: form.email,
//                     department: form.department,
//                     role: form.role,
//                 },
//             });

//             // update localStorage
//             const storedUser = JSON.parse(localStorage.getItem("user"));

//             localStorage.setItem(
//                 "user",
//                 JSON.stringify({
//                     ...storedUser,
//                     full_name: form.full_name,
//                     email: form.email,
//                 })
//             );

//             alert("Profile Updated Successfully");

//         } catch (error) {
//             console.log("PROFILE UPDATE ERROR:", error);
//         }
//     };

//     return (
//         <div className="w-full">
//             {/* TOP */}
//             <div className="flex flex-col xl:flex-row xl:items-center gap-8">
//                 <img
//                     src={image || settingProfile}
//                     className="w-[120px] h-[120px] xl:w-[150px] xl:h-[150px] rounded-full object-cover"
//                     alt="Profile"
//                 />

//                 <div>
//                     <h2 className="text-[22px] xl:text-[26px] font-semibold text-gray-700 dark:text-white">
//                         Profile Picture
//                     </h2>
//                     <p className="text-gray-500 mt-1 mb-4">
//                         Update your profile photo
//                     </p>
//                     <div className="flex gap-3">
//                         <button
//                             onClick={() => fileRef.current.click()}
//                             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg transition"
//                         >
//                             Upload New
//                         </button>
//                         <button
//                             onClick={handleRemove}
//                             className="border dark:border-gray-600 px-6 py-2.5 rounded-xl hover:shadow-md dark:text-white"
//                         >
//                             Remove
//                         </button>
//                     </div>
//                     <input ref={fileRef} type="file" hidden onChange={handleUpload} />
//                 </div>
//             </div>

//             {/* FORM */}
//             <div className="mt-10 w-full xl:w-[90%]">
//                 {/* ROW 1 */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div>
//                         <label className="text-sm font-medium dark:text-gray-200">
//                             Full Name <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                             className="w-full mt-2 border rounded-xl px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
//                             value={form.full_name}
//                             onChange={(e) => setForm({ ...form, full_name: e.target.value })}
//                         />
//                     </div>
//                     <div>
//                         <label className="text-sm font-medium dark:text-gray-200">
//                             Email <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                             className="w-full mt-2 border rounded-xl px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
//                             value={form.email}
//                             onChange={(e) => setForm({ ...form, email: e.target.value })}
//                         />
//                     </div>
//                 </div>

//                 {/* ROW 2 */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
//                     <div>
//                         <label className="text-sm font-medium dark:text-gray-200">Role</label>
//                         <input
//                             className="w-full mt-2 border rounded-xl px-4 py-3 bg-gray-100 dark:bg-gray-700 dark:text-white"
//                             value={form.role}
//                             readOnly
//                         />
//                     </div>
//                     <div>
//                         <label className="text-sm font-medium dark:text-gray-200">
//                             Department <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                             className="w-full mt-2 border rounded-xl px-4 py-3 bg-gray-100 dark:bg-gray-700 dark:text-white"
//                             value={form.department}
//                             readOnly
//                         />
//                     </div>
//                     <div>
//                         <label className="text-sm font-medium dark:text-gray-200">
//                             Contact <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                             className="w-full mt-2 border rounded-xl px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
//                             placeholder="123-456-7890"
//                         />
//                     </div>
//                 </div>
//             </div>
            
//         </div>
//     );
// }

import { useState, useRef, useEffect, forwardRef, useImperativeHandle } from "react";
import api from "../../../utils/axiosConfig";
import settingProfile from "../../../assets/dashboard/setting-profile.jpg";

const ProfileSettings = forwardRef((props, ref) => {
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const fileRef = useRef();

    const [form, setForm] = useState({
        full_name: "",
        email: "",
        role: "",
        department: "",
        contact: "",
    });
    
    useEffect(() => {
        fetchProfile();
    }, []);

    useImperativeHandle(ref, () => ({
        save: handleSave
    }));

    const fetchProfile = async () => {
        try {
            setLoading(true);
            setError(null);
            
            const storedUser = JSON.parse(localStorage.getItem("user"));
            console.log("Stored User:", storedUser);

            if (!storedUser?.id) {
                setError("User not found. Please login again.");
                setLoading(false);
                return;
            }

            const response = await api.get(`/users/${storedUser.id}`);
            const user = response.data;
            console.log("API Response:", user);

            setForm({
                full_name: user.full_name || "",
                email: user.email || "",
                role: user.role || "",
                department: user.department || "",
                contact: user.contact || "",
            });

            // Handle profile picture - matches your database column name
            if (user.profile_picture) {
                // Check if it's a full URL or relative path
                if (user.profile_picture.startsWith('http')) {
                    setImage(user.profile_picture);
                } else {
                    setImage(`http://localhost:8000/${user.profile_picture}`);
                }
            }

        } catch (error) {
            console.error("PROFILE FETCH ERROR:", error);
            setError(error.response?.data?.message || "Failed to load profile data");
        } finally {
            setLoading(false);
        }
    };

    const handleUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Show preview immediately
            setImage(URL.createObjectURL(file));
            console.log("Image selected:", file.name);
        }
    };

    const handleRemove = () => {
        setImage(null);
        if (fileRef.current) {
            fileRef.current.value = "";
        }
    };

    const handleSave = async () => {
        try {
            // Upload profile picture if a new one was selected
            if (fileRef.current?.files[0]) {
                const formData = new FormData();
                formData.append("file", fileRef.current.files[0]);

                const uploadResponse = await api.put(
                    "/users/upload-profile-pic",
                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );
                console.log("Profile picture uploaded:", uploadResponse.data);
            }

            // Update user profile info
            const updateResponse = await api.put("/users/profile", null, {
                params: {
                    full_name: form.full_name,
                    email: form.email,
                    department: form.department,
                    role: form.role,
                    contact: form.contact, // Make sure contact is included
                },
            });
            console.log("Profile update response:", updateResponse.data);

            // Update localStorage
            const storedUser = JSON.parse(localStorage.getItem("user"));
            localStorage.setItem(
                "user",
                JSON.stringify({
                    ...storedUser,
                    full_name: form.full_name,
                    email: form.email,
                })
            );

            // Refetch to get updated profile picture
            await fetchProfile();

            return { success: true, message: "Profile Updated Successfully" };

        } catch (error) {
            console.error("PROFILE UPDATE ERROR:", error);
            return { success: false, message: error.response?.data?.message || "Failed to update profile" };
        }
    };

    if (loading) {
        return (
            <div className="w-full flex justify-center items-center py-12">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600 dark:text-gray-400">Loading profile data...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full text-center py-12">
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                    <p className="text-red-600 dark:text-red-400">{error}</p>
                    <button 
                        onClick={fetchProfile}
                        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full">
            {/* TOP SECTION */}
            <div className="flex flex-col xl:flex-row xl:items-center gap-8">
                <img
                    src={image || settingProfile}
                    className="w-[120px] h-[120px] xl:w-[150px] xl:h-[150px] rounded-full object-cover"
                    alt="Profile"
                />

                <div>
                    <h2 className="text-[22px] xl:text-[26px] font-semibold text-gray-700 dark:text-white">
                        Profile Picture
                    </h2>
                    <p className="text-gray-500 mt-1 mb-4">
                        Update your profile photo
                    </p>
                    <div className="flex gap-3">
                        <button
                            onClick={() => fileRef.current.click()}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg transition"
                        >
                            Upload New
                        </button>
                        <button
                            onClick={handleRemove}
                            className="border dark:border-gray-600 px-6 py-2.5 rounded-xl hover:shadow-md dark:text-white"
                        >
                            Remove
                        </button>
                    </div>
                    <input ref={fileRef} type="file" hidden onChange={handleUpload} accept="image/*" />
                </div>
            </div>

            {/* FORM SECTION */}
            <div className="mt-10 w-full xl:w-[90%]">
                {/* ROW 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="text-sm font-medium dark:text-gray-200">
                            Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            className="w-full mt-2 border rounded-xl px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                            value={form.full_name}
                            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                            placeholder="Enter your full name"
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium dark:text-gray-200">
                            Email <span className="text-red-500">*</span>
                        </label>
                        <input
                            className="w-full mt-2 border rounded-xl px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="Enter your email"
                        />
                    </div>
                </div>

                {/* ROW 2 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                    <div>
                        <label className="text-sm font-medium dark:text-gray-200">Role</label>
                        <input
                            className="w-full mt-2 border rounded-xl px-4 py-3 bg-gray-100 dark:bg-gray-700 dark:text-white"
                            value={form.role}
                            readOnly
                            disabled
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium dark:text-gray-200">
                            Department <span className="text-red-500">*</span>
                        </label>
                        <input
                            className="w-full mt-2 border rounded-xl px-4 py-3 bg-gray-100 dark:bg-gray-700 dark:text-white"
                            value={form.department}
                            readOnly
                            disabled
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium dark:text-gray-200">
                            Contact <span className="text-red-500">*</span>
                        </label>
                        <input
                            className="w-full mt-2 border rounded-xl px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                            placeholder="Enter your contact number"
                            value={form.contact}
                            onChange={(e) => setForm({ ...form, contact: e.target.value })}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
});

ProfileSettings.displayName = "ProfileSettings";

export default ProfileSettings;
