import { useEffect, useState } from "react";

const useRegister = (userDetails) => {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (userDetails) {
            console.log(userDetails.firstName);

            setName(userDetails.firstName);
            setMessage("Successfully registered");
        }
    }, [userDetails]);

    return { name, message };
};

export default useRegister;
