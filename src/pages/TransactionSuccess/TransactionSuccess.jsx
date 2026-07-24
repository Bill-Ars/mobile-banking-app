import { useLocation, useNavigate } from "react-router-dom";
import { MoreVertical, X } from "lucide-react";


import Button from "../../components/Button/Button";

import SuccessCard from "../../components/SuccessCard/SuccessCard";


import "./TransactionSuccess.css";




function TransactionSuccess(){


    const navigate = useNavigate();


    const {state} = useLocation();



    const amount = state?.amount || 0;




    return(


        <div className="transaction-success">



            <header className="success-header">


                <button
                onClick={()=>navigate(-1)}
                >

                    <X size={20}/>

                </button>



                <MoreVertical size={22}/>



            </header>






            <SuccessCard
                amount={amount}
                contact={state?.contact}
            />






            <div className="success-button">


                <Button

                    text="Voltar ao Início"

                    onClick={()=>navigate("/home")}

                />


            </div>



        </div>



    )


}


export default TransactionSuccess;