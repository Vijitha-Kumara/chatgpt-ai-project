import './SinUpPage.css'
import {
  SignUp,
} from "@clerk/react";
const SinUpPage = () => {
  return (
    <div className="sinUpPage">
      <SignUp path="/sign-up" forceRedirectUrl="/dashboard" />
    </div>
  )
}
export default SinUpPage
