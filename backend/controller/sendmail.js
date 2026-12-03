import { senders } from "../services/mailsend.js";
export const sendmailed= async(req,res)=>{
    try{
          const {values,dates,enquiryFor, emailHTML}=req.body;
          if (!emailHTML || !values?.name || !values?.phone) {
      return res.status(400).json({
        success: false,
        message: "Required enquiry details are missing."
      });
    }
              await senders({values,dates,enquiryFor,emailHTML})

        return( res.status(200).json({
            message:"successfully sent the email"
          }))
    }
   catch(error){
   return( res.json({
        message:`failed with error ${error}`
    }))
   }

}