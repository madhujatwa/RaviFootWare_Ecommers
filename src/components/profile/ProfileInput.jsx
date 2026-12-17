const ProfileInput = ({
    label,
    name,
    value,
    onChange,
    type = "text",
    disabled = false,
    placeholder = ""
}) => {

    return (
        <div className="space-y-2">

            <label className="text-sm font-semibold text-gray-700">
                {label}
            </label>

            <input
                type={type}
                name={name}
                value={value ?? ""}
                onChange={onChange}
                disabled={disabled}
                placeholder={placeholder}
                className="w-full rounded-lg border border-gray-300
                px-4 py-3 outline-none transition
                focus:border-orange-500 focus:ring-2
                focus:ring-orange-100 disabled:bg-gray-100"
            />

        </div>
    );
};

export default ProfileInput;