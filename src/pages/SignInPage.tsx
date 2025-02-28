
import SignIn from "@/components/SignIn";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SignInPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <Navbar />
      <div className="flex-grow flex items-center justify-center">
        <SignIn />
      </div>
      <Footer />
    </div>
  );
};

export default SignInPage;
