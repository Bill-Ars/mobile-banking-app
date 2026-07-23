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
                    Transfer Review
                </h2>


            </header>



            <TransferSummaryCard 
                amount={amount}
                contact={state?.contact}
            />



            <div className="category">

                <h3>
                    Choose Category
                </h3>


                <div className="category-grid">


                    <div className="category-item">
                        🍴
                        <span>
                            Food & Drinks
                        </span>
                    </div>



                    <div className="category-item active">

                        🎁

                        <span>
                            Gifts
                        </span>

                    </div>



                    <div className="category-item">

                        🧾

                        <span>
                            Bills
                        </span>

                    </div>



                    <div className="category-item">

                        🚗

                        <span>
                            Transportation
                        </span>

                    </div>


                    <div className="category-item">

                        🎮

                        <span>
                            Entertainment
                        </span>

                    </div>


                </div>


            </div>



            <div className="review-button">


                <Button

                text="Confirm Transfer"

                onClick={handleConfirm}

                />


            </div>



        </div>

    )

}


export default TransferReview;