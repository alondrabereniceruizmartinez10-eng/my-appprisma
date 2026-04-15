import SignUpForm from "@/modules/auth/interface/SingUpForm";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 shadow-lg rounded-xl">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Crear Cuenta
        </h2>
        <SignUpForm />
      </div>
    </div>
  )
}