import { PricingTable } from "@clerk/nextjs";
import { div } from "motion/react-client";
import React from "react";

function Pricing() {
    return(
        <div className="mt-20">
            <h2 className="font-bold text-3xl my-5 text-center">AI planned pricing</h2>
            <div style={{maxWidth:'800px',margin:'0 auto',padding:'0 irem'}}>
            <PricingTable />
        </div>
        </div>
    )
}
export default Pricing;