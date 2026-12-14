// pages/admin/AdminLoginPage.jsx – username + password form with validation
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import FormField from "../../components/common/FormField";
import Button from "../../components/common/Button";
import Icon from "../../components/common/Icon";
import { validateLogin } from "../../utils/validators";
import { USE_MOCK } from "../../utils/constants";

const PHOTO = "https://images.unsplash.com/photo-1727893119356-1702fe921cf9?auto=format&fit=crop&w=1400&q=70";

export default function AdminLoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: "", password: "", remember: false });
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/admin" replace />;

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
    setErrors({ ...errors, [k]: "" });
    setBanner("");
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validateLogin(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    try {
      await login(form);
      navigate(location.state?.from?.pathname || "/admin", { replace: true });
    } catch (err) {
      setBanner(err.message || "Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="lgn">
      <section className="vis">
        <img src={PHOTO} alt="" onError={(e) => e.currentTarget.remove()} />
        <div className="vb"><i><Icon name="leaf" /></i>GreenLane Auto Care</div>
        <div>
          <h2>Run your workshop <em>smarter</em> every day.</h2>
          <p>Approve bookings, manage services and keep every customer appointment on track from one dashboard.</p>
          <div className="vs">
            <span><b>12.5k+</b><small>Vehicles serviced</small></span>
            <span><b>98%</b><small>Happy customers</small></span>
          </div>
        </div>
        <small>© 2026 GreenLane Auto Care</small>
      </section>

      <section className="fm">
        <div className="box">
          <h1>Admin login</h1>
          <p>Sign in to manage bookings and services.</p>
          {banner && <div className="ban show" role="alert">{banner}</div>}
          <form onSubmit={submit} noValidate>
            <FormField label="Username" id="username" value={form.username} onChange={set("username")} error={errors.username} placeholder="Enter your username" autoComplete="username" autoFocus />
            <FormField label="Password" id="password" error={errors.password}>
              <div className="pw">
                <input id="password" type={show ? "text" : "password"} value={form.password} onChange={set("password")} placeholder="Enter your password" autoComplete="current-password" />
                <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>
                  <Icon name={show ? "eyeoff" : "eye"} />
                </button>
              </div>
            </FormField>
            <div className="ir2">
              <label><input type="checkbox" checked={form.remember} onChange={set("remember")} /> Remember me</label>
              <a className="lnk" href="#forgot" onClick={(e) => e.preventDefault()}>Forgot password?</a>
            </div>
            <Button type="submit" loading={loading} style={{ width: "100%", padding: 14 }}>{loading ? "Signing in…" : "Log in"}</Button>
          </form>
          {USE_MOCK && <div className="hint"><b>Demo login:</b> username <b>admin</b> · password <b>admin123</b></div>}
        </div>
      </section>
    </div>
  );
}
