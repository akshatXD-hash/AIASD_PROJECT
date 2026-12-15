import { useAuth } from "../context/AuthContext";
import { PinForm } from "../components/PinForm";
export function Profile() {
  const { user } = useAuth();
  return (
    <>
      <h1>Student profile</h1>
      <dl>
        {["name", "student_id", "college_id", "email", "phone"].map((k) => (
          <div key={k}>
            <dt>{k.replace("_", " ")}</dt>
            <dd>{user[k]}</dd>
          </div>
        ))}
      </dl>
      <PinForm />
    </>
  );
}
