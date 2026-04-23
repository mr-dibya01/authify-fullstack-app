const GoogleLoginButton = () => {
  const loginWithGoogle = () => {
    window.location.href = "http://localhost:5000/auth/google";
  };

  return (
    <button
      onClick={loginWithGoogle}
      className="bg-white text-black px-4 py-2 rounded"
    >
      Sign in with Google
    </button>
  );
};

export default GoogleLoginButton;
