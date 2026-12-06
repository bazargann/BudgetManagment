function Login() {
  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-danger p-3">
      <form className="card border-success shadow p-4 w-100" style={{ maxWidth: "360px" }}>
        <h3 className="text-center text-success mb-4">ورود | ثبت نام</h3>

        <input type="text" className="form-control mb-3" placeholder="نام کاربری" />
        <input type="password" className="form-control mb-3" placeholder="رمز عبور" />

        <button type="submit" className="btn btn-success">ورود</button>
      </form>
    </div>
  );
}

export default Login;
