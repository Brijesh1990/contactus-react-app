import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Feedback from "./Feedback";
// import './Style.css'
// import 'animate.css'
import './Contact.css'
import ContactUs from "./ContactUs";
createRoot(document.getElementById("demo")).render(
    <StrictMode>
     {/* <Feedback/> */}
     <ContactUs />
    </StrictMode>
)