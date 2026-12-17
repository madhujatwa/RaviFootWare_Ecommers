const BASE_URL = "http://localhost:8080/api/profile";

const getToken = () => localStorage.getItem("token");

const request = async (url, options = {}) => {

    const response = await fetch(url, {
        ...options,
        headers: {
            Authorization: `Bearer ${getToken()}`,
            ...(options.body instanceof FormData
                ? {}
                : { "Content-Type": "application/json" }),
            ...options.headers
        }
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(data?.message || "Something went wrong");
    }

    return data;
};

export const getMyProfile = () => {
    return request(`${BASE_URL}/me`);
};

export const updateMyProfile = (profileData) => {
    return request(`${BASE_URL}/me`, {
        method: "PUT",
        body: JSON.stringify(profileData)
    });
};

export const changePassword = (passwordData) => {
    return request(`${BASE_URL}/change-password`, {
        method: "PUT",
        body: JSON.stringify(passwordData)
    });
};

export const uploadProfileImage = (file) => {

    const formData = new FormData();

    formData.append("file", file);

    return request(`${BASE_URL}/upload-image`, {
        method: "POST",
        body: formData
    });
};