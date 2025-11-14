import React, { useState } from "react";
import { useMutation } from "@apollo/client";
import { ADD_TRANSACTION } from "../graphql/mutations";
import { GET_ALL_TRANSACTIONS, GET_ALL_COMPTES } from "../graphql/queries";

const TransactionForm = () => {
    const [compteId, setCompteId] = useState("");
    const [type, setType] = useState("DEPOT");
    const [montant, setMontant] = useState("");

    const [addTransaction] = useMutation(ADD_TRANSACTION, {
        refetchQueries: [
            { query: GET_ALL_TRANSACTIONS },
            { query: GET_ALL_COMPTES },
        ],
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await addTransaction({
            variables: {
                transactionRequest: {
                    compteId,
                    type,
                    montant: parseFloat(montant),
                },
            },
        });

        setMontant("");
    };

    return (
        <form className="p-4 bg-white rounded shadow" onSubmit={handleSubmit}>
            <h2 className="text-xl font-bold mb-4">Ajouter une Transaction</h2>

            <input
                type="text"
                placeholder="ID du compte"
                className="w-full border p-2 rounded mb-2"
                value={compteId}
                onChange={(e) => setCompteId(e.target.value)}
                required
            />

            <select
                className="w-full border p-2 rounded mb-2"
                value={type}
                onChange={(e) => setType(e.target.value)}
            >
                <option value="DEPOT">Dépôt</option>
                <option value="RETRAIT">Retrait</option>
            </select>

            <input
                type="number"
                placeholder="Montant"
                className="w-full border p-2 rounded mb-2"
                value={montant}
                onChange={(e) => setMontant(e.target.value)}
                required
            />

            <button className="bg-green-600 text-white px-4 py-2 rounded">
                Ajouter
            </button>
        </form>
    );
};

export default TransactionForm;
