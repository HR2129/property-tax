import { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/Context/AuthContext";

import bgImage from "@/assets/bg.png"; // Put your background image in /assets folder

const Login = () => {
    const navigate = useNavigate();
    const { loginAdmin } = useAuth();

    const [formData, setFormData] = useState({ in_UserId: "", in_password: "" });
    const [captchaInput, setCaptchaInput] = useState("");
    const [captchaValue, setCaptchaValue] = useState(generateCaptcha());
    const [captchaValid, setCaptchaValid] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Generate random 5-character CAPTCHA
    function generateCaptcha() {
        return Math.random().toString(36).substring(2, 7).toUpperCase();
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCaptchaChange = (e) => {
        setCaptchaInput(e.target.value.toUpperCase());
        setCaptchaValid(e.target.value.toUpperCase() === captchaValue);
    };

    const refreshCaptcha = () => {
        const newCaptcha = generateCaptcha();
        setCaptchaValue(newCaptcha);
        setCaptchaInput("");
        setCaptchaValid(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!captchaValid) {
            setError("Please complete the CAPTCHA correctly");
            return;
        }

        setLoading(true);
        try {
            const res = await axios.post(
                `${import.meta.env.VITE_API_BASE_URL}/login`,
                formData
            );

            if (res.data?.token) {
                const { token, user } = res.data;

                localStorage.setItem("token", token);
                localStorage.setItem("user", JSON.stringify(user));

                loginAdmin(user, token);
                navigate("/HomePage/Dashboard");
            } else {
                setError("Invalid username or password");
                refreshCaptcha();
            }
        } catch (err) {
            setError(err?.response?.data?.message || err.message || "Something went wrong");
            refreshCaptcha();
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="relative flex min-h-screen items-center justify-center bg-blue-50 overflow-hidden"
            style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Overlay blur */}
            <div className="absolute inset-0 bg-black/10 backdrop-blur-xs"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 w-full max-w-md"
            >
                <Card className="bg-white/40 backdrop-blur-md shadow-lg rounded-xl border border-white/20">
                    <CardHeader>
                        <CardTitle className="text-center text-3xl font-bold text-blue-400">
                            ASCENTech Nagarkaryavali
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Username */}
                            <div className="space-y-1">
                                <Label htmlFor="in_UserId">Username</Label>
                                <Input
                                    id="in_UserId"
                                    name="in_UserId"
                                    value={formData.in_UserId}
                                    onChange={handleChange}
                                    required
                                    className="transition-all duration-300 focus:ring-blue-500"
                                />
                            </div>
                            {/* Password */}
                            <div className="space-y-1">
                                <Label htmlFor="in_password">Password</Label>
                                <Input
                                    id="in_password"
                                    name="in_password"
                                    type="password"
                                    value={formData.in_password}
                                    onChange={handleChange}
                                    required
                                    className="transition-all duration-300 focus:ring-blue-500"
                                />
                            </div>
                            {/* CAPTCHA */}
                            <div className="space-y-2">
                                <Label>CAPTCHA</Label>
                                <div className="flex items-center space-x-2">
                                    <div className="px-3 py-2 bg-gray-200/50 font-mono text-lg tracking-widest select-none rounded-md border border-gray-300">
                                        {captchaValue}
                                    </div>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={refreshCaptcha}
                                    >
                                        Refresh
                                    </Button>
                                </div>
                                <Input
                                    placeholder="Enter CAPTCHA"
                                    value={captchaInput}
                                    onChange={handleCaptchaChange}
                                    required
                                    className="transition-all duration-300 focus:ring-blue-500"
                                />
                            </div>

                            {/* Error message */}
                            {error && (
                                <Alert variant="destructive" className="mt-2 flex justify-center items-center bg-red-100 text-white">
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}

                            {/* Submit button */}
                            <Button
                                type="submit"
                                className="w-full bg-blue-600 text-white hover:bg-blue-700 transition-all duration-300"
                                disabled={loading}
                            >
                                {loading ? "Logging in..." : "Login"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
};

export default Login;
