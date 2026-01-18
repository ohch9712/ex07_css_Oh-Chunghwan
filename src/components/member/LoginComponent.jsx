const LoginComponent = ({ username, password, onChange, onSubmit }) => {
  return (
    <form onSubmit={onSubmit}>
      <h3>탱이냥 이동</h3>
      <input
        type="text"
        name="username"
        placeholder="username"
        value={username}
        onChange={onChange}
      />
      <input
        type="password"
        name="password"
        placeholder="password"
        value={password}
        onChange={onChange}
      />
      <button type="submit">LOGIN</button>
    </form>
  );
};

export default LoginComponent;