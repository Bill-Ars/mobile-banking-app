import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import Button from "../../components/Button/Button";
import TransferSummaryCard from "../../components/TransferSummaryCard/TransferSummaryCard";

import "./TransferReview.css";


function TransferReview(){

    const navigate = useNavigate();

    const {state} = useLocation();


    const amount = state?.amount || 0;


    function handleConfirm(){

        navigate("/transaction-success",{

            state:{
                amount,
                contact:state?.contact
            }

        });

    }




    return(

        <div className="transfer-review">


            <header className="review-header">

                <button
                onClick={()=>navigate(-1)}
                >

                    <ArrowLeft size={20}/>

                </button>


                <h2>
                    Revisão de Transferência
                </h2>


            </header>



            <TransferSummaryCard 
                amount={amount}
                contact={state?.contact}
            />




            <div className="category">

                <h3>
                    Escolha a Categoria
                </h3>


                <div className="category-grid">


                    <div className="category-item">
                        🍴
                        <span>
                            Comida & Bebidas
                        </span>
                    </div>




                    <div className="category-item active">

                        🎁

                        <span>
                            Presentes
                        </span>

                    </div>




                    <div className="category-item">

                        🧾

                        <span>
                            Contas
                        </span>

                    </div>




                    <div className="category-item">

                        🚗

                        <span>
                            Transporte
                        </span>

                    </div>


                    <div className="category-item">

                        🎮

                        <span>
                            Entretenimento
                        </span>

                    </div>


                </div>


            </div>



            <div className="review-button">


                <Button

                text="Confirmar Transferência"

                onClick={handleConfirm}

                />


            </div>



        </div>

    )

}


export default TransferReview;