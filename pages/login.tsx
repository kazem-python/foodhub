import { loginService } from "@/services/auth";
import { ChangeEvent, Fragment, useState } from "react"

const Login = () => {
    const [level, setLevel] = useState(0);
    const [message, setMessage] = useState({
        text: "لطفا برای ورود شماره همراه خود را وارد کنید",
        isError: false,
    });
    const [loading, setLoading] = useState(false);
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const next = () => {
        switch (level) {
            case 0:
                if (phone.trim().length == 11 && phone.trim().startsWith("09")) {
                    setMessage({text: "لطفا رمز عبور خود را وارد کنید", isError: false});
                    setLevel(1);
                }
                else{
                    setMessage({text: "لطفا شماره همراه خود را کامل وارد کنید", isError: true});
                }
                break;
            case 1:
                if (password.trim().length >= 4) {
                    login();
                }
                break;
        }
    }
    const login = async () => {
        setLoading(true);
        if (await loginService(phone, password)) {
            location.replace("/");
        }
        else {
            setMessage({text: "نام کاربری یا رمز عبور شما اشتباه است", isError: true});
        }
        setLoading(false);
    }
    return (
        <Fragment>
            <div className="w-80 h-64 rounded-xlborder-gray-300 text-center mt-20 m-auto">
                <h1 className="text-blue-500 text-lg font-bold mt-40">ورود</h1>
                <p 
                style={{color: message.isError ? "red" : ""}}
                className="text-sm text-gray-600 mt-4">{message.text}</p>
                <div className="mt-10">
                    {level == 0 ?
                        <input
                            type="text"
                            className="w-64 h-10 rounded-xl border-1 border-gray-200 p-2 outline-none placeholder:text-right focus:border-blue-500"
                            value={phone}
                            maxLength={11}
                            inputMode="numeric"
                            placeholder="شماره همراه"
                            onKeyDown={(key)=> key.key == "Enter" ? next() : ""}
                            onInput={(e: ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                        /> :
                        <input
                            type="password"
                            className="w-64 h-10 rounded-xl border-1 border-gray-200 p-2 outline-none placeholder:text-right focus:border-blue-500"
                            value={password}
                            maxLength={11}
                            inputMode="text"
                            placeholder="رمز عبور"
                            onKeyDown={(key)=> key.key == "Enter" ? next() : ""}
                            onInput={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                        />}
                </div>
                <br />
                <button
                    onClick={() => next()}
                    disabled={loading}
                    className="w-40 h-10 bg-blue-600 text-white font-black cursor-pointer rounded-full">بعدی</button>
            </div>
        </Fragment>
    )
}

export default Login;