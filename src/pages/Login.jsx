import { Formik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiUser, FiLock, FiLogIn } from "react-icons/fi";
import { toast } from "react-toastify";

function Login() {
    const navigate = useNavigate();

    const validationSchema = Yup.object({
        username: Yup.string()
            .trim()
            .min(3, "Username too short")
            .max(15, "Username too long")
            .required("Username is required"),
        password: Yup.string()
            .trim()
            .min(6, "Password too short")
            .max(16, "Password too long")
            .required("Password is required"),
    });

    const styles = {
        page: "fixed inset-0 flex items-center justify-center px-4 bg-blue-400 overflow-hidden",
        card: "relative w-full max-w-md rounded-2xl bg-white border-2 border-blue-500 shadow-2xl p-8",
        titleWrap: "mb-6 text-center",
        brand: "inline-block text-blue-700 font-bold text-2xl",
        heading: "text-2xl font-semibold text-slate-900 mt-2",
        sub: "text-sm text-slate-500 mt-1",
        errorBox:
            "mb-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700",
        form: "space-y-4",
        label: "text-sm text-slate-600 font-semibold",
        fieldWrap: "mt-2 relative",
        icon: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-lg",
        inputBase:
            "w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-50 text-slate-900 border outline-none transition",
        inputOk:
            "border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-200",
        inputErr:
            "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200",
        errText: "mt-1 text-red-600 text-sm",
        button: "w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 text-white py-2.5 font-semibold hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed",
    };

    const inputClass = (hasError) =>
        `${styles.inputBase} ${hasError ? styles.inputErr : styles.inputOk}`;

    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <div className={styles.titleWrap}>
                    <p className={styles.brand}>MiniShop</p>
                    <h2 className={styles.heading}>Welcome back</h2>
                    <p className={styles.sub}>Login to continue shopping</p>
                </div>

                <Formik
                    initialValues={{ username: "", password: "" }}
                    validationSchema={validationSchema}
                    onSubmit={(values, { setSubmitting }) => {

                        axios
                            .post("https://dummyjson.com/auth/login", values)
                            .then((response) => {
                                sessionStorage.setItem(
                                    "authToken",
                                    response.data.accessToken
                                );
                                toast.success("Login successful ✅");
                                navigate("/home");
                            })
                            .catch((error) => {
                                const msg =
                                    error.response?.data?.message ||
                                    "Login failed";
                                toast.error(msg);
                            })
                            .finally(() => setSubmitting(false));
                    }}
                >
                    {({
                        values,
                        errors,
                        touched,
                        handleChange,
                        handleBlur,
                        handleSubmit,
                        isSubmitting,
                    }) => (
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div>
                                <label className={styles.label}>Username</label>
                                <div className={styles.fieldWrap}>
                                    <FiUser className={styles.icon} />
                                    <input
                                        type="text"
                                        name="username"
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        value={values.username}
                                        placeholder="Enter username"
                                        className={inputClass(
                                            errors.username && touched.username
                                        )}
                                    />
                                </div>
                                {errors.username && touched.username && (
                                    <p className={styles.errText}>
                                        {errors.username}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={styles.label}>Password</label>
                                <div className={styles.fieldWrap}>
                                    <FiLock className={styles.icon} />
                                    <input
                                        type="password"
                                        name="password"
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        value={values.password}
                                        placeholder="Enter password"
                                        className={inputClass(
                                            errors.password && touched.password
                                        )}
                                    />
                                </div>
                                {errors.password && touched.password && (
                                    <p className={styles.errText}>
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={styles.button}
                            >
                                <FiLogIn />
                                {isSubmitting ? "Logging in..." : "Login"}
                            </button>
                        </form>
                    )}
                </Formik>
            </div>
        </div>
    );
}

export default Login;
