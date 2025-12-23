import React from "react";
import Sales from "@/components/Sales";
import NavBar from "@/components/NavBar";
import Transaction from "@/components/Transaction";
import VisitorsOverview from "@/components/VisitorsOverview";
import OverallSales from "@/components/OverallSales";

const HomePage = () => {
    return (
        <>
            <div>
                <Sales />
                <OverallSales />
                <VisitorsOverview />
                <Transaction />
            </div>
        </>
    );
};

export default HomePage;
