import { Check } from "lucide-react";

import "./SuccessCard.css";


function SuccessCard({ amount, contact }) {


    return (

        <div className="success-card">


            <div className="success-icon">

                <Check size={35}/>

            </div>



            <h3>
                Transfer Successful
            </h3>



            <h1>
                ${amount}
            </h1>



            <div className="transaction-info">


                <div>
                    <span>
                        Reference Number
                    </span>

                    <p>
                        ID73471212
                    </p>
                </div>



                <div>
                    <span>
                        Status
                    </span>

                    <p className="success-text">
                        Success ✓
                    </p>
                </div>




                <div>
                    <span>
                        Category
                    </span>

                    <p>
                        Gifts
                    </p>
                </div>



                <div>
                    <span>
                        Recipient Name
                    </span>

                    <p>
                        {contact?.name}
                    </p>
                </div>





                <div>
                    <span>
                        Account
                    </span>

                    <p>
                        {contact?.phone}
                    </p>
                </div>




                <div>
                    <span>
                        Transaction Type
                    </span>

                    <p>
                        E-Wallet Transfer
                    </p>
                </div>




                <div>
                    <span>
                        Date & Time
                    </span>

                    <p>
                        29 Jan 2025, 09:41
                    </p>
                </div>



                <div>
                    <span>
                        Transfer Amount
                    </span>

                    <p>
                        ${amount}
                    </p>
                </div>



                <div>
                    <span>
                        Admin Fee
                    </span>

                    <p>
                        $0
                    </p>
                </div>


                <hr/>


                <div className="total">

                    <span>
                        Total Amount
                    </span>

                    <p>
                        ${amount}
                    </p>

                </div>



            </div>


        </div>

    )

}


export default SuccessCard;