import React from "react";
import { useQuery } from "@apollo/client";
import { GET_ALL_COMPTES } from "../graphql/queries";

const CompteList = () => {
    const { loading, error, data } = useQuery(GET_ALL_COMPTES);

    if (loading) return <p>Chargement...</p>;
    if (error) return <p>Erreur : {error.message}</p>;

    return (
        <div className="p-4 bg-white rounded shadow">
            <h2 className="text-xl font-bold mb-4">Liste des Comptes</h2>

            {data.allComptes.map((compte) => (
                <div key={compte.id} className="border p-3 mb-3 rounded">
                    <p><strong>ID :</strong> {compte.id}</p>
                    <p><strong>Solde :</strong> {compte.solde} €</p>
                    <p>
                        <strong>Date de création :</strong>{" "}
                        {new Date(compte.dateCreation).toLocaleDateString()}
                    </p>
                    <p><strong>Type :</strong> {compte.type}</p>
                </div>
            ))}
        </div>
    );
};

export default CompteList;
