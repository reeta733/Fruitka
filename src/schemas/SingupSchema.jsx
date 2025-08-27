import * as YUP from "yup";
import axios from "axios";
import { API_URL } from "../constants/API_URL";
/*
name: "",
      email: "",
      password: "",
      repassword: "",
      gender: "",
      state: "",
      city: "",
      address: "",
      contact: "",
*/
let SignupSchema = YUP.object({
  name: YUP.string()
    .test(
      "is-capitalized",
      "Name must start with a capital letter",
      (a) =>{
        let arr = a.split("");
        let x = arr[0];
        if(x.toUpperCase()==x){
          return true
        }else{
          return false
        }
      })
    .required("Insert Your Name"),

  email: YUP.string()
    .email("Insert Correct Email id")
    .test(
      "checkUsername",
      "This Username/Email is already taken",
      async (a) => {
        let response = await axios.get(`${API_URL}/singup/checkusername/${a}`);
        return response.data;
      }
    )
    .required("Insert Your Email Id"),

  password: YUP.string()
    .test("abc", "Password should be more then 3 char", (a) => {
      if (a.length <= 3) {
        return false;
      } else {
        return true;
      }
    })
    .required("Insert Your Password"),

  repassword: YUP.string()
    .oneOf([YUP.ref("password")], "Passwords must match")
    .required("Insert Your Repassword"),

  contact: YUP.number()
  .typeError("Insert Numbers only")
    .min(1000000000, "Contact number must be exactly 10 digits")
    .required("Insert Your Contact Number"),

  gender: YUP.string().required("Select Your Gender"),
  state: YUP.string().required("Select Your State"),
  city: YUP.string().required("Select Your City"),
  address: YUP.string().required("Insert Your Full Address"),
});

export default SignupSchema;
