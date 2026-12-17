import { useEffect, useState } from "react";
import {
    getMyProfile,
    updateMyProfile
} from "../../api/profileApi";

import ProfileInput from "../../components/profile/ProfileInput";

const WholesalerProfile = () => {

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phoneNumber: "",
        businessName: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        gstNumber: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {

        const fetchProfile = async () => {

            try {

                const response = await getMyProfile();

                setProfile({
                    ...profile,
                    ...response
                });

            } catch (error) {
                console.error("Profile Error:", error);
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

            await updateMyProfile(profile);

            alert("Profile updated successfully!");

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

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-[#171717]">
                        Business Profile
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Manage your business and personal information.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-8 rounded-xl border bg-white p-6 shadow-sm"
                >

                    <div>
                        <h2 className="mb-5 text-xl font-bold">
                            Personal Information
                        </h2>

                        <div className="grid gap-5 md:grid-cols-2">

                            <ProfileInput
                                label="Owner Name"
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
                    </div>

                    <div className="border-t pt-6">

                        <h2 className="mb-5 text-xl font-bold">
                            Business Information
                        </h2>

                        <div className="grid gap-5 md:grid-cols-2">

                            <ProfileInput
                                label="Business Name"
                                name="businessName"
                                value={profile.businessName}
                                onChange={handleChange}
                            />

                            <ProfileInput
                                label="GST Number"
                                name="gstNumber"
                                value={profile.gstNumber}
                                onChange={handleChange}
                            />

                            <ProfileInput
                                label="Address"
                                name="address"
                                value={profile.address}
                                onChange={handleChange}
                            />

                            <ProfileInput
                                label="City"
                                name="city"
                                value={profile.city}
                                onChange={handleChange}
                            />

                            <ProfileInput
                                label="State"
                                name="state"
                                value={profile.state}
                                onChange={handleChange}
                            />

                            <ProfileInput
                                label="Pincode"
                                name="pincode"
                                value={profile.pincode}
                                onChange={handleChange}
                            />

                        </div>
                    </div>

                    <div className="flex justify-end border-t pt-6">

                        <button
                            type="submit"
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

export default WholesalerProfile;