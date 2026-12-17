import { useEffect, useState } from "react";
import {
    getMyProfile,
    updateMyProfile
} from "../../api/profileApi";

import ProfileInput from "../../components/profile/ProfileInput";

const AdminProfile = () => {

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phoneNumber: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {

        const fetchProfile = async () => {
            try {
                const response = await getMyProfile();

                setProfile(prev => ({
                    ...prev,
                    ...response
                }));

            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();

    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setProfile(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            await updateMyProfile({
                name: profile.name,
                phoneNumber: profile.phoneNumber
            });

            alert("Admin profile updated successfully!");

        } catch (error) {
            alert(error.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="p-8">Loading profile...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-10">

            <div className="mx-auto max-w-5xl">

                <h1 className="text-3xl font-bold text-[#171717]">
                    Admin Profile
                </h1>

                <p className="mb-8 mt-2 text-gray-500">
                    Manage your administrator account.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 rounded-xl border bg-white p-6 shadow-sm"
                >

                    <div className="grid gap-5 md:grid-cols-2">

                        <ProfileInput
                            label="Full Name"
                            name="name"
                            value={profile.name}
                            onChange={handleChange}
                        />

                        <ProfileInput
                            label="Email Address"
                            name="email"
                            value={profile.email}
                            disabled
                        />

                        <ProfileInput
                            label="Phone Number"
                            name="phoneNumber"
                            value={profile.phoneNumber}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="border-t pt-5">

                        <h2 className="mb-3 font-bold">
                            Account Information
                        </h2>

                        <p className="text-sm text-gray-500">
                            Role: ADMIN
                        </p>

                    </div>

                    <div className="flex justify-end">

                        <button
                            disabled={saving}
                            className="rounded-lg bg-[#e85d04] px-7 py-3
                            font-semibold text-white hover:bg-orange-700
                            disabled:opacity-50"
                        >
                            {saving ? "Saving..." : "Save Changes"}
                        </button>

                    </div>

                </form>

            </div>
        </div>
    );
};

export default AdminProfile;