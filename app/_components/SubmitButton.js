"use client";
import { useFormStatus } from "react-dom";
function SubmitButton({ children, pendingLabel }) {
  //this hook must be used in a client component
  //that is rendered inside the form with the server action
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
    >
      {pending ? pendingLabel : children}
    </button>
  );
}

export default SubmitButton;
