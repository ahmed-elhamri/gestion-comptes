import React from "react";
import { useQuery } from "@apollo/client";
import { GET_ALL_TRANSACTIONS } from "../graphql/queries";

const TransactionList = () => {
    const { loading, error, data } = useQuery(GET_ALL_TRANSACTIONS);

    if (loading) return <p>Chargement...</p>;
    if (error) return <p>Erreur : {error.message}</p>;

    return (
        <div className="p-4 bg-white rounded shadow">
            <h2 className="text-xl font-bold mb-4">Historique des Transactions</h2>

            {data.allTransactions.map((t) => (
                <div key={t.id} className="border p-3 mb-3 rounded">
                    <p><strong>ID :</strong> {t.id}</p>
                    <p><strong>Type :</strong> {t.type}</p>
                    <p><strong>Montant :</strong> {t.montant} €</p>
                    <p><strong>Date :</strong> {new Date(t.date).toLocaleString()}</p>
                    <p><strong>Compte :</strong> {t.compte.id}</p>
                </div>
            ))}
        </div>
    );
};

export default TransactionList;
