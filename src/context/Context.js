import { createContext, useState } from "react";

let User = createContext();

function Context({children}) {
    const [user, setUser] = useState({
        userDetails: null,  // بيانات المستخدم تكون null في البداية
        token: null         // التوكن هيبقى null في البداية
    });

    return (
        <User.Provider value={{user, setUser}}>
            {children}
        </User.Provider>
    );
}

export default Context;
export { User };
