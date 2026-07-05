import "./App.css";
import {
  SignInButton,
  SignOutButton,
  UserButton,
  useUser,
} from "@clerk/react";

function App() {
  const { isSignedIn } = useUser();

  return (
    <>
      <h1>Welcome to InterviewX</h1>

      {!isSignedIn ? (
        <SignInButton mode="modal">
          <button>Login</button>
        </SignInButton>
      ) : (
        <>
          <UserButton />
          <SignOutButton />
        </>
      )}
    </>
  );
}

export default App;